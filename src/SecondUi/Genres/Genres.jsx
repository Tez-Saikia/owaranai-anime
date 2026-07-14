import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Genres() {
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [animeList, setAnimeList] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchGenres = async (retries = 3) => {
      // Force-clear the localStorage to avoid using old data
      localStorage.removeItem("genres");

      const cachedGenres = localStorage.getItem("genres");

      if (cachedGenres) {
        console.log("Using cached genres:", JSON.parse(cachedGenres));
        setGenres(JSON.parse(cachedGenres));
        return;
      }

      try {
        const response = await axios.get(
          "https://api.jikan.moe/v4/genres/anime"
        );
        console.log("API Response:", response.data);

        if (response.data && Array.isArray(response.data.data)) {
          const allGenres = response.data.data;
          const limitedGenres = allGenres.slice(0, 18);
          console.log("Limited Genres:", limitedGenres);
          localStorage.setItem("genres", JSON.stringify(limitedGenres));
          setGenres(limitedGenres);
        } else {
          console.error("Invalid genre data format");
          setError("Invalid genre data format received.");
        }
      } catch (error) {
        if (error.response && error.response.status === 429 && retries > 0) {
          console.log(`Retrying... (${3 - retries} attempts left)`);
          setTimeout(() => fetchGenres(retries - 1), 2000 * (4 - retries));
        } else {
          console.error("Error fetching genres:", error);
          setError("Failed to load genres. Try again later.");
        }
      }
    };

    setTimeout(fetchGenres, 2000); // Delay request to avoid 429
  }, []);

  // Fetch anime related to the selected genre
  const handleGenreClick = async (genreId) => {
    setSelectedGenre(genreId); // Update selected genre
    setAnimeList([]); // Reset the anime list

    try {
      const response = await axios.get(
        `https://api.jikan.moe/v4/anime?genre=${genreId}`
      );
      console.log("Anime for selected genre:", response.data);

      if (response.data && Array.isArray(response.data.data)) {
        setAnimeList(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching anime for selected genre:", error);
      setError("Failed to load anime for this genre.");
    }
  };

  return (
    <div className="pl-52 pt-16 pr-52">
      <h1 className="text-white text-4xl font-bold">Genres</h1>
      <div className="bg-[#171720] p-6 mt-4">
        {error ? (
          <p className="text-red-500 text-lg">{error}</p>
        ) : (
          <ul className="grid grid-cols-6 gap-y-10 text-white text-lg">
            {genres.length > 0 ? (
              genres.map((genre) => (
                <li
                  key={genre.mal_id}
                  className="text-center cursor-pointer"
                  onClick={() => handleGenreClick(genre.mal_id)}
                >
                  {genre.name}
                </li>
              ))
            ) : (
              <p className="text-center text-white">Loading genres...</p>
            )}
          </ul>
        )}
      </div>

      {/* Display anime list related to the selected genre */}
      {selectedGenre && (
        <div className="mt-6">
          <h2 className="text-white text-2xl font-bold">
            Anime in this Genre:
          </h2>
          <div className="grid grid-cols-4 gap-4 mt-4">
            {animeList.length > 0 ? (
              animeList.map((anime) => (
                <Link
                  to={`/anime/${anime.mal_id}`}
                  key={anime.mal_id}
                  className="bg-[#282830] p-4 rounded-md"
                >
                  <img
                    src={anime.images.jpg.image_url}
                    alt={anime.title}
                    className="w-full h-48 object-cover rounded-md"
                  />
                  <h3 className="text-white mt-2">{anime.title}</h3>
                </Link>
              ))
            ) : (
              <p className="text-center text-white">Loading anime...</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Genres;
