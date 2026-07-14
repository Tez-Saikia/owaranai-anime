import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Ghibli() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get("https://ghibliapi.vercel.app/films");

        const moviesList = response.data.map((movie) => ({
          id: movie.id,
          title: movie.title,
          image: movie.image || "/path/to/placeholder.jpg", // Fallback image
        }));

        setMovies(moviesList);
      } catch (error) {
        console.error("Error fetching Ghibli movies:", error);
        setError("Failed to load Ghibli movies.");
      }
    };

    fetchMovies();
  }, []);

  return (
    <div className="pl-52 pt-16">
      <h1 className="text-white text-4xl font-bold">Popular Studio Ghibli Movies</h1>

      <div className="grid grid-cols-5 gap-4 pt-6 pr-40">
        {error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          movies.slice(0, 20).map((movie) => (
            <Link to={`/ghibliui/${movie.id}`} key={movie.id} className="w-44 cursor-pointer">
              <img
                src={movie.image}
                alt={movie.title}
                className="w-full h-60 rounded-lg object-cover"
                onError={(e) => (e.target.src = "/path/to/placeholder.jpg")} // Handle broken images
              />
              <p className="text-white text-sm mt-2 text-center">{movie.title}</p>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

export default Ghibli;
