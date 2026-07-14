import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Nav from "../../Nav/Nav";
import Share from "../../SecondUi/ShareOptions/Share";
import Footer from "../../Footer/Footer";

function GhibliUi() {
  const { id } = useParams(); // Get movie ID from URL
  const [movie, setMovie] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovieData = async () => {
      try {
        const response = await axios.get(
          `https://ghibliapi.vercel.app/films/${id}`
        );
        const movieData = response.data;

        setMovie({
          title: movieData.title,
          image: movieData.image,
          description: movieData.description,
          director: movieData.director,
          releaseDate: movieData.release_date,
        });
      } catch (error) {
        console.error("Error fetching movie details:", error);
      }
      setLoading(false);
    };

    fetchMovieData();
  }, [id]); // Re-run when `id` changes

  if (loading) {
    return <div className="text-center text-white pt-96">Loading...</div>;
  }

  return (
    <div>
      <Nav />

      {/* Movie Banner */}
      <div className="relative flex justify-center items-center pt-16">
        <div className="relative max-w-[68.5rem] w-full mx-auto">
          <img
            src={movie.image}
            alt={movie.title}
            className="w-full h-[80vh] object-contain transition-opacity duration-1000 ease-in-out rounded-t-lg bg-gray-800"/>
        </div>
      </div>

      {/* Movie Details */}
      <div className="px-[13.2rem]">
        <div className="bg-[#171720] h-auto text-center text-white  pt-4 pb-6">
          <h2 className="text-4xl font-bold">{movie.title}</h2>
          <p className="mt-2 text-lg text-gray-300">
            <strong>Director:</strong> {movie.director}
          </p>
          <p className="text-lg text-gray-300">
            <strong>Release Date:</strong> {movie.releaseDate}
          </p>
          <p className="mt-4 text-gray-300 text-sm px-10 ">
            {movie.description}
          </p>
        </div>
      </div>

      <Share />
      <Footer />
    </div>
  );
}

export default GhibliUi;
