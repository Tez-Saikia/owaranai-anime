import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Latest() {
  const [animeList, setAnimeList] = useState([]);
  const [error, setError] = useState("");

  const fetchData = async (retries = 3, delay = 2000) => {
    try {
      const response = await axios.get(
        "https://api.jikan.moe/v4/anime?order_by=start_date&sort=desc"
      );
      const uniqueAnimeList = removeDuplicates(response.data.data.slice(0, 15)); // Limit to 15 unique anime
      setAnimeList(uniqueAnimeList);
      setError(""); // Reset error if request is successful
    } catch (error) {
      if (error.response && error.response.status === 429 && retries > 0) {
        // Retry after a delay if 429 error occurs
        setError(`Too many requests. Retrying in ${delay / 1000} seconds...`);
        console.log(`Retrying... (${retries} attempts left)`);
        setTimeout(() => fetchData(retries - 1, delay * 2), delay);
      } else {
        console.error("Error fetching latest anime:", error);
        setError("Failed to load latest anime.");
        setAnimeList([]);
      }
    }
  };

  const removeDuplicates = (animeArray) => {
    const uniqueMap = new Map();
    animeArray.forEach((anime) => {
      if (!uniqueMap.has(anime.mal_id)) {
        uniqueMap.set(anime.mal_id, anime);
      }
    });
    return Array.from(uniqueMap.values());
  };

  useEffect(() => {
    fetchData(); // Initial fetch
  }, []);

  return (
    <div className="pt-16">
      <h1 className="text-white text-4xl font-bold pl-52">Latest Releases</h1>
      <div className="grid grid-cols-5 gap-4 pt-6 pr-40 pl-52">
        {animeList.map((anime) => (
          <Link
            to={`/anime/${anime.mal_id}`}
            key={anime.mal_id}
            className="w-44 cursor-pointer"
          >
            <a href={anime.url} target="_blank" rel="noopener noreferrer">
              <img
                src={anime.images?.jpg?.image_url || "/path/to/placeholder.jpg"}
                alt={anime.title}
                className="w-full h-60 rounded-lg object-cover"
              />
            </a>
            <p className="text-white text-sm mt-2 text-center">
              {anime.title || "No Title"}
            </p>
          </Link>
        ))}
      </div>
      {error && <p className="text-red-500 text-center mt-4">{error}</p>}
    </div>
  );
}

export default Latest;
