import React, { useState, useEffect } from "react";
import Logo from "../imgs/Logo.png";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Nav() {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // Fetch suggestions from both APIs as user types
  useEffect(() => {
    if (searchQuery.trim()) {
      const fetchSuggestions = async () => {
        try {
          // Fetch Ghibli movies
          const ghibliResponse = await axios.get(
            "https://ghibliapi.vercel.app/films"
          );
          const ghibliResults = ghibliResponse.data
            .filter((movie) =>
              movie.title.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((movie) => ({
              id: movie.id,
              title: movie.title,
              type: "Ghibli",
            }));

          // Fetch anime from Jikan API
          const animeResponse = await axios.get(
            `https://api.jikan.moe/v4/anime?q=${searchQuery}`
          );
          const animeResults = animeResponse.data.data.map((anime) => ({
            id: anime.mal_id,
            title: anime.title,
            type: "Anime",
          }));

          // Combine results & update suggestions
          setSuggestions([...ghibliResults, ...animeResults]);
        } catch (error) {
          console.error("Error fetching suggestions:", error);
        }
      };

      fetchSuggestions();
    } else {
      setSuggestions([]); // Clear suggestions if searchQuery is empty
    }
  }, [searchQuery]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      try {
        // Fetch Ghibli movies
        const ghibliResponse = await axios.get(
          "https://ghibliapi.vercel.app/films"
        );
        const ghibliResults = ghibliResponse.data.filter((movie) =>
          movie.title.toLowerCase().includes(searchQuery.toLowerCase())
        );

        // Fetch anime from Jikan API
        const animeResponse = await axios.get(
          `https://api.jikan.moe/v4/anime?q=${searchQuery}`
        );
        const animeResults = animeResponse.data.data;

        // Navigate to search results with both datasets
        navigate("/search-results", {
          state: { movies: ghibliResults, anime: animeResults },
        });
      } catch (error) {
        console.error("Error fetching search results:", error);
      }
    }
  };

  const handleSuggestionClick = (title) => {
    setSearchQuery(title); // Set the search box with clicked suggestion
    setSuggestions([]); // Hide suggestions
  };

  // Toggle the sidebar open/closed
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleLogoClick = () => {
    navigate("/SecondUi");
  };

  return (
    <div className="flex justify-between items-center pl-52 pr-[30rem] relative">
      {/* Sidebar Menu */}
      <div
        className={`fixed top-0 left-0 w-44 h-full bg-[#171720] text-white transition-all transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } z-40`}
      >
        <div className="flex flex-col p-4">
          <img src={Logo} alt="Owaranai Anime Logo" className="w-32 mb-6" />
          <Link
            to={"/firstui"}
            className="p-3 hover:bg-[#2c2c2c] cursor-pointer"
          >
            Home
          </Link>
          <Link
            to={"/allanime"}
            className="p-3 hover:bg-[#2c2c2c] cursor-pointer"
          >
            All Anime
          </Link>
          <Link to={"/about"} className="p-3 hover:bg-[#2c2c2c] cursor-pointer">
            About
          </Link>
        </div>
      </div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        height="40px"
        viewBox="0 -960 960 960"
        width="40px"
        fill="white"
        className="cursor-pointer z-50"
        onClick={toggleSidebar}
      >
        <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z" />
      </svg>

      <img
        onClick={handleLogoClick}
        src={Logo}
        alt="Owaranai Anime Logo"
        className="w-32 cursor-pointer"
      />

      <div className="relative w-[20rem]">
        <form onSubmit={handleSearchSubmit}>
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search..."
            className="bg-[#171720] w-full h-12 text-white pr-2 rounded-full p-4 focus:outline-none"
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="29px"
            viewBox="0 -960 960 960"
            width="29px"
            fill="white"
            className="absolute right-2 top-2 mr-4 cursor-pointer"
            onClick={handleSearchSubmit}
          >
            <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" />
          </svg>
        </form>

        {/* Display search suggestions */}
        {suggestions.length > 0 && (
          <ul className="absolute left-0 w-full bg-[#1e1e2a] text-white rounded-lg shadow-lg mt-2 max-h-60 overflow-y-auto z-50">
            {suggestions.map((suggestion, index) => (
              <li
                key={index}
                className="p-3 border-b border-gray-600 hover:bg-[#2c2c2c] cursor-pointer flex justify-between"
                onClick={() => handleSuggestionClick(suggestion.title)}
              >
                {suggestion.title}{" "}
                <span className="text-sm text-gray-400">
                  ({suggestion.type})
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Nav;
