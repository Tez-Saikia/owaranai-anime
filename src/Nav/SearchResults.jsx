import React from "react";
import { Link, useLocation } from "react-router-dom";
import Nav from "./Nav";
import Footer from "../Footer/Footer";

function SearchResults() {
  const location = useLocation();
  const searchResults = location.state || {}; // Ensure state exists
  const movies = searchResults.movies || []; // Default to empty array
  const anime = searchResults.anime || []; // Default to empty array

  return (
    <div>
      <Nav />
      <div className="px-32 py-8">
        <div className="bg-[#171720] p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl text-white text-center pt-8 font-bold border-b-2 border-gray-500 pb-6">
            Search Results
          </h2>

          {movies.length === 0 && anime.length === 0 ? (
            <p className="text-white text-center mt-6">No results found</p>
          ) : (
            <>
              {/* Ghibli Movies Section */}
              {movies.length > 0 && (
                <>
                  <h3 className="text-2xl text-white font-semibold mt-6">
                    Studio Ghibli Movies
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-6">
                    {movies.map((movie) => (
                      <Link
                        to={`/ghibliui/${movie.id}`}
                        key={movie.id}
                        className="bg-[#1e1e2a] p-6 text-center rounded-lg transition-all hover:scale-105 cursor-pointer hover:bg-[#2c2c2c] shadow-lg"
                      >
                        <img
                          src={movie.image}
                          alt={movie.title}
                          className="w-full h-72 object-cover rounded-md mb-4 transition-transform duration-300 hover:scale-110"
                        />
                        <h3 className="mt-2 text-lg text-white font-semibold">
                          {movie.title}
                        </h3>
                        <p className="text-sm text-gray-300 mt-2">
                          {movie.director}
                        </p>
                      </Link>
                    ))}
                  </div>
                </>
              )}

              {/* Jikan Anime Section */}
              {anime.length > 0 && (
                <>
                  <h3 className="text-2xl text-white font-semibold mt-6">
                    Anime Results
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-6">
                    {anime.map((show) => (
                      <Link
                        to={`/anime/${show.mal_id}`}
                        key={show.mal_id}
                        className="bg-[#1e1e2a] p-6 text-center rounded-lg transition-all hover:scale-105 cursor-pointer hover:bg-[#2c2c2c] shadow-lg"
                      >
                        <img
                          src={show.images.jpg.image_url}
                          alt={show.title}
                          className="w-full h-72 object-cover rounded-md mb-4 transition-transform duration-300 hover:scale-110"
                        />
                        <h3 className="mt-2 text-lg text-white font-semibold">
                          {show.title}
                        </h3>
                        <p className="text-sm text-gray-300 mt-2">
                          {show.year || "Unknown Year"}
                        </p>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default SearchResults;
