import { Link } from "react-router-dom";
import "../Most Fav/MostFav.css";
import React, { useEffect, useState } from "react";
import axios from "axios";

function MostPopular() {
  const [showMore, setShowMore] = useState(false);
  const [mostPopulr, setMostPopulr] = useState([]);
  const [error, setError] = useState("");

  const fetchAnimeData = async (retries = 3, delay = 2000) => {
    try {
      const response = await axios.get(
        "https://api.jikan.moe/v4/top/anime?filter=bypopularity&limit=25",
      );
      setMostPopulr(response.data.data);
      setError(""); // Reset error if request is successful
    } catch (error) {
      if (error.response && error.response.status === 429 && retries > 0) {
        // Retry after a delay if 429 error occurs
        setError(`Too many requests. Retrying in ${delay / 1000} seconds...`);
        console.log(`Retrying... (${retries} attempts left)`);
        setTimeout(() => fetchAnimeData(retries - 1, delay * 2), delay);
      } else {
        console.error("Error fetching most popular anime:", error);
        setError("Failed to load most popular anime.");
        setMostPopulr([]);
      }
    }
  };

  useEffect(() => {
    fetchAnimeData();
  }, []);

  const displayedAnime = showMore ? mostPopulr : mostPopulr.slice(0, 10);

  return (
    <div className="pt-16">
      <h1 className="text-white text-4xl font-bold pl-52">Most Popular</h1>

      {/* Cards Container */}
      <div className="grid grid-cols-5 gap-4 pt-6 pr-40 pl-52">
        {error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          displayedAnime.map((anime) => (
            <Link
              to={`/anime/${anime.mal_id}`}
              key={anime.mal_id}
              className="w-44 cursor-pointer"
            >
              <img
                src={anime.images?.jpg?.image_url || "/path/to/placeholder.jpg"}
                alt={anime.title}
                className="w-full h-60 rounded-lg object-cover"
              />

              <p className="text-white text-sm mt-2 text-center">
                {anime.title || "No Title"}
              </p>
            </Link>
          ))
        )}
      </div>

      <div className="flex justify-center items-center pt-12">
        <button
          onClick={() => setShowMore(!showMore)}
          className="mf-custom-bg text-white px-6 py-2 rounded-lg text-lg font-semibold cursor-pointer"
        >
          {showMore ? "Show Less" : "See More"}
        </button>
      </div>
    </div>
  );
}
export default MostPopular;
