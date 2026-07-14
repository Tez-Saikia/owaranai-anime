import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import "./Trending.css";
import { Link } from "react-router-dom";

function Trending() {
  const [animeList, setAnimeList] = useState([]);
  const [startIndex, setStartIndex] = useState(0); // Track the start index of visible cards
  const containerRef = useRef(null); // Ref for the cards container

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get("https://api.jikan.moe/v4/top/anime");
      setAnimeList(response.data.data);
    };
    fetchData();
  }, []); // Only run once when the component mounts

  // Show 5 anime items at a time
  const displayedAnime = animeList.slice(startIndex, startIndex + 5);

  const handleNext = () => {
    if (startIndex + 5 < animeList.length) {
      setStartIndex(startIndex + 5); // Move to the next 5 cards
      if (containerRef.current) {
        // Scroll to the next group of cards
        containerRef.current.scrollLeft += containerRef.current.offsetWidth;
      }
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 5); // Move to the previous 5 cards
      if (containerRef.current) {
        // Scroll to the previous group of cards
        containerRef.current.scrollLeft -= containerRef.current.offsetWidth;
      }
    }
  };

  return (
    <div className="pl-52 pt-32 relative">
      {" "}
      {/* Add relative to position the buttons absolutely */}
      {/* Title */}
      <h1 className="text-white text-4xl font-bold">Trending</h1>

      {/* Cards Container */}
      <div
        ref={containerRef}
        className="flex gap-14 overflow-x-auto pt-6"
        style={{ overflow: "hidden" }} // Hide the scrollbar
      >
        {displayedAnime.map((anime, index) => (
          <Link
            to={`/anime/${anime.mal_id}`}
            key={index}
            className="w-44 flex-shrink-0 cursor-pointer"
            style={{ height: "300px" }} // Fixed height for each card
          >
            {/* Image */}
            <img
              src={anime.images.jpg.image_url}
              alt={anime.title}
              className="w-full h-60 rounded-lg object-cover"
            />
            {/* Title */}
            <p
              className="text-white text-sm mt-2 text-center"
              style={{
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis", // Truncate overflowed text
              }}
            >
              {anime.title}
            </p>
          </Link>
        ))}
      </div>
      {/* Navigation Buttons */}
      <div className="pl-28 relative">
        <button
          onClick={handlePrev}
          className="custom-arrow text-white text-2xl py-2 px-6 rounded absolute -left-28 bottom-36 transform -translate-y-1/2 cursor-pointer"
          style={{ display: startIndex === 0 ? "none" : "block" }} // Hide button when at the start
        >
          ←
        </button>
      </div>
      <div className="pr-28 relative">
        <button
          onClick={handleNext}
          className="custom-arrow text-white text-2xl py-2 px-6 rounded absolute right-24 bottom-28 transform -translate-y-1/2 cursor-pointer"
          style={{
            display: startIndex + 5 >= animeList.length ? "none" : "block", // Hide button when at the end
          }}
        >
          →
        </button>
      </div>
    </div>
  );
}

export default Trending;
