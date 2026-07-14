import React, { useState } from "react";
import Logo from "../imgs/Logo.png";
import "./FirstUi.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function FirstUi() {
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    setInputValue(event.target.value);
  };

  const fetchSearchResults = async (query) => {
    if (!query.trim()) return; // If the query is empty, do not fetch

    setLoading(true);
    
    try {
      // Fetch Ghibli movies
      const ghibliResponse = await axios.get("https://ghibliapi.vercel.app/films");
      const ghibliResults = ghibliResponse.data.filter((movie) =>
        movie.title.toLowerCase().includes(query.toLowerCase())
      );

      // Fetch anime from Jikan API
      const animeResponse = await axios.get(`https://api.jikan.moe/v4/anime`, {
        params: { q: query, limit: 10 },
      });
      const animeResults = animeResponse.data.data;

      // Navigate to search results with both datasets
      navigate("/search-results", {
        state: { movies: ghibliResults, anime: animeResults },
      });
    } catch (error) {
      console.error("Error fetching search results:", error);
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchSearchResults(inputValue); // Fetch results when form is submitted
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSearchSubmit(event); // Trigger the search when Enter is pressed
    }
  };

  const handleBtnClick = () => {
    navigate("/SecondUi");
  };


  return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-1/2 h-auto rounded-[1.8rem] custom-opacity">
        <div className="flex justify-center items-center pb-4">
          <img src={Logo} alt="" className="w-32" />
        </div>
        <div className="flex justify-center items-center flex-col pb-12">
          <div className="flex justify-center items-center pb-10">
            <input
              type="text"
              value={inputValue}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              className="w-80 h-12 bg-[#15141C] rounded-[.6rem] rounded-br-none rounded-e-none mr-1 focus:outline-none text-white p-4"
              placeholder="Search..."
              autoComplete="off"
            />
            <div
              onClick={handleSearchSubmit}
              className="w-12 h-12 bg-[#15141C] rounded-[.6rem] rounded-bl-none rounded-tl-none flex justify-center items-center hover:bg-[#211F2C] cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                viewBox="0 -960 960 960"
                width="24px"
                fill="white"
              >
                <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" />
              </svg>
            </div>
          </div>

          {loading && <p className="text-[#E3E0E0] text-center text-sm">Loading results...</p>}

          <p className="text-[#E3E0E0] text-center text-sm leading-[1.5rem]">
            Welcome to <span className="font-bold">Owaranai Anime</span>—your ultimate destination for non-stop
            anime excitement! <br /> Dive into a world of vibrant stories,
            intricate characters, and immersive plots at the click of a button.{" "}
            <br /> Owaranai Anime offers a curated collection of classic
            favorites and the latest releases.{" "}
          </p>

          <button
            onClick={handleBtnClick}
            className="w-40 h-12 bg-[#15141C] text-white font-bold rounded-[.6rem] mt-10 hover:bg-[#211F2C] cursor-pointer"
          >
            Watch Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default FirstUi;
