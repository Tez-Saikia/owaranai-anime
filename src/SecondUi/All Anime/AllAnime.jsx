import React, { useState, useEffect } from "react";
import axios from "axios";
import Nav from "../../Nav/Nav";
import { Link } from "react-router-dom";
import Footer from "../../Footer/Footer";

function AllAnime() {
  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Function to fetch anime data with retries
  const fetchAnimeWithDelay = async (page, retries = 5, delay = 3000) => {
    try {
      const response = await axios.get("https://api.jikan.moe/v4/anime", {
        params: { page: page, limit: 25 },
      });
      return response.data.data;
    } catch (err) {
      if (err.response && err.response.status === 429 && retries > 0) {
        console.log(`Rate limit exceeded. Retrying... (${retries} retries left)`);
        await new Promise((resolve) => setTimeout(resolve, delay)); // Exponential delay
        return fetchAnimeWithDelay(page, retries - 1, delay * 2); // Double the delay each retry
      } else {
        throw new Error("Failed to fetch anime.");
      }
    }
  };

  useEffect(() => {
    const fetchAllAnime = async () => {
      let allAnimeData = JSON.parse(localStorage.getItem("animeData"));
      
      if (
        allAnimeData &&
        new Date().getTime() - allAnimeData.timestamp < 600000
      ) {
        setAnimeList(allAnimeData.data);
        setLoading(false);
        return;
      }

      try {
        // Fetch airing anime
        const airingAnimeResponse = await fetchAnimeWithDelay(1);

        // Fetch top anime
        const topAnimeResponse = await fetchAnimeWithDelay(1);

        allAnimeData = [...airingAnimeResponse, ...topAnimeResponse];

        // Cache the response
        localStorage.setItem(
          "animeData",
          JSON.stringify({ data: allAnimeData, timestamp: new Date().getTime() })
        );

        setAnimeList(allAnimeData);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching anime:", err);
        setError("Failed to load anime. Please try again later.");
        setLoading(false);
      }
    };

    fetchAllAnime();
  }, []);

  return (
    <div >
      <Nav />
      <div className="pl-52 pt-16 pr-52 pb-12">
        <h1 className="text-white text-4xl font-bold">All Anime</h1>
        <div className="bg-[#171720] p-6 mt-4">
          {loading ? (
            <p className="text-white text-lg">Loading anime...</p>
          ) : error ? (
            <p className="text-red-500 text-lg">{error}</p>
          ) : (
            <ul className="grid grid-cols-4 gap-6 text-white">
              {animeList.length > 0 ? (
                animeList.map((anime) => (
                  <Link
                    to={`/anime/${anime.mal_id}`}
                    key={anime.mal_id}
                    className="bg-[#2c2c2c] p-4 rounded-md"
                  >
                    <img
                      src={anime.images.jpg.image_url}
                      alt={anime.title}
                      className="w-full h-40 object-cover rounded-md"
                    />
                    <h2 className="mt-2 text-xl font-semibold">{anime.title}</h2>
                  </Link>
                ))
              ) : (
                <p className="text-white">No anime available to display.</p>
              )}
            </ul>
          )}
        </div>
      </div>
      <Footer/>
    </div>
  );
}

export default AllAnime;

