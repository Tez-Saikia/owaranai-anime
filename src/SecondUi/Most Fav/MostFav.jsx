import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function MostFav() {
  const [topAiring, setTopAiring] = useState([]);
  const [error, setError] = useState("");
  const [showMore, setShowMore] = useState(false);

  const fetchTopAiring = async (retries = 3, delay = 2000) => {
    try {
      const response = await axios.get("https://api.jikan.moe/v4/top/anime");
      setTopAiring(response.data.data);
      setError(""); // Reset error if request is successful
    } catch (error) {
      if (error.response && error.response.status === 429 && retries > 0) {
        // Retry after a delay if 429 error occurs
        setError(`Too many requests. Retrying in ${delay / 1000} seconds...`);
        console.log(`Retrying... (${retries} attempts left)`);
        setTimeout(() => fetchTopAiring(retries - 1, delay * 2), delay);
      } else {
        console.error("Error fetching most favorite anime:", error);
        setError("Failed to load most favorite anime.");
        setTopAiring([]);
      }
    }
  };

  useEffect(() => {
    fetchTopAiring(); // Initial fetch
  }, []);

  const displayedAnime = showMore ? topAiring : topAiring.slice(0, 10);

  return (
    <div className="pt-32">
      <h1 className="text-white text-4xl font-bold pl-52">Most Favourite</h1>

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
                  src={
                    anime.images?.jpg?.image_url || "/path/to/placeholder.jpg"
                  }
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

      {/* See More / Show Less Button */}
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

export default MostFav;
