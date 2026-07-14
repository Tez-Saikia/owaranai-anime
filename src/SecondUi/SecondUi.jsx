import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Nav from "../Nav/Nav";
import Trending from "./Trending/Trending";
import Latest from "./Latest/Latest";
import Genres from "./Genres/Genres";
import MostFav from "./Most Fav/MostFav";
import MostPopular from "./Most Popular/MostPopular";
import Ghibli from "./Ghibli/Ghibli";
import Footer from "../Footer/Footer";
import Share from "./ShareOptions/Share";
import "./SecondUi.css";

function SecondUi() {
  const [animeList, setAnimeList] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Function to fetch trending anime
  const fetchTrendingAnime = async (retryCount = 0) => {
    try {
      setLoading(true);
      const response = await axios.get(
        "https://api.jikan.moe/v4/top/anime?filter=airing&limit=10"
      );

      let uniqueAnime = [];
      let seenTitles = new Set();

      response.data.data.forEach((anime) => {
        if (!seenTitles.has(anime.mal_id)) {
          seenTitles.add(anime.mal_id);
          uniqueAnime.push(anime);
        }
      });

      let filteredAnime = uniqueAnime.slice(0, 4);

      // Find Alien Stage and replace it with a different anime
      const alienIndex = filteredAnime.findIndex(
        (anime) => anime.mal_id === 55255
      );
      if (alienIndex !== -1) {
        // Find a replacement anime that is NOT in the top 4
        const replacementAnime = uniqueAnime.find(
          (anime) =>
            anime.mal_id !== 55255 &&
            !filteredAnime.some((a) => a.mal_id === anime.mal_id)
        );

        if (replacementAnime) {
          filteredAnime[alienIndex] = replacementAnime;
        }
      }

      console.log("Updated Anime List:", filteredAnime); // Debugging

      setAnimeList([...filteredAnime]); // Force state update
      setLoading(false);
    } catch (err) {
      if (err.response?.status === 429 && retryCount < 3) {
        setTimeout(
          () => fetchTrendingAnime(retryCount + 1),
          2000 * (retryCount + 1)
        );
      } else {
        setError("Failed to fetch anime. Please try again later.");
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchTrendingAnime();
  }, []);

  // Auto-slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (animeList.length) {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % animeList.length);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [animeList]);

  // Manual navigation
  const goToPrevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? animeList.length - 1 : prevIndex - 1
    );
  };

  const goToNextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % animeList.length);
  };

  const handleBtnClick = (anime) => {
    console.log("Selected Anime:", anime);
    navigate(`/anime/${anime.mal_id}`, { state: { anime } });
  };

  return (
    <div>
      <Nav />

      {/* Display loading message */}
      {loading && (
        <div className="text-center text-white text-2xl py-10">
          Loading anime...
        </div>
      )}

      {/* Display error message */}
      {error && (
        <div className="text-center text-red-500 text-xl py-10">{error}</div>
      )}

      {/* Main Anime Display */}
      {!loading && !error && animeList.length > 0 && (
        <>
          {/* Centered Image with Matching Width */}
          <div className="relative flex justify-center items-center pt-16">
            <div className="relative max-w-[68.5rem] w-full mx-auto">
              {/* Main Image */}
              <img
                src={animeList[currentIndex]?.images?.jpg?.large_image_url}
                alt={animeList[currentIndex]?.title}
                className="w-full h-[80vh] object-contain transition-opacity duration-1000 ease-in-out rounded-t-lg bg-black"
              />

              {/* Left Button */}
              <button
                onClick={goToPrevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 custom-bg text-white p-3 rounded-full cursor-pointer transition"
              >
                ❮
              </button>

              {/* Right Button */}
              <button
                onClick={goToNextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 custom-bg text-white p-3 rounded-full cursor-pointer transition"
              >
                ❯
              </button>

              {/* Dots Indicator */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {animeList.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full ${
                      index === currentIndex ? "bg-white" : "bg-gray-500"
                    }`}
                  ></button>
                ))}
              </div>
            </div>
          </div>

          {/* Anime Details (Fixed Height) */}
          <div className="bg-gradient-to-r from-[#171720] to-[#20202c] max-w-[68.5rem] w-full h-36 mx-auto pb-4 px-12 flex justify-between items-center overflow-hidden">
            <div className="max-w-[70%]">
              <h3 className="text-[#2C2B40] text-2xl font-bold pt-4">
                #{currentIndex + 1} Spotlight
              </h3>
              <h1 className="text-white text-4xl font-black pt-2 truncate">
                {animeList[currentIndex]?.title}
              </h1>
              <h3 className="text-[#DBDBDB] text-2xl font-bold pt-2 truncate">
                Studio:{" "}
                {animeList[currentIndex]?.studios?.[0]?.name || "Unknown"}
              </h3>
            </div>

            {/* Watch Now Button */}
            <div className="pt-6">
              <button
                onClick={() => handleBtnClick(animeList[currentIndex])}
                className="bg-[#2e2e3e] w-56 h-16 text-white font-black text-2xl px-6 py-3 rounded-full flex items-center gap-2 text-nowrap cursor-pointer hover:bg-[#3a3a4e] transition"
              >
                <span className="bg-[#171720] rounded-full p-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="24px"
                    viewBox="0 -960 960 960"
                    width="24px"
                    fill="white"
                  >
                    <path d="M320-200v-560l440 280-440 280Zm80-280Zm0 134 210-134-210-134v268Z" />
                  </svg>
                </span>
                Watch Now
              </button>
            </div>
          </div>
        </>
      )}

      {/* Other Sections */}
      <Trending />
      <Share />
      <Latest />
      <Genres />
      <MostFav />
      <MostPopular />
      <Ghibli />

      {/* Footer */}
      <div className="pt-24">
        <Footer />
      </div>
    </div>
  );
}

export default SecondUi;
