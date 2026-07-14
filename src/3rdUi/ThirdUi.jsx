import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Nav from "../Nav/Nav";
import { FaRegPlayCircle } from "react-icons/fa";
import Share from "../SecondUi/ShareOptions/Share";
import Footer from "../Footer/Footer";
import { format } from "date-fns";

function ThirdUi() {
  const params = useParams();

console.log("URL:", window.location.pathname);
console.log("Params:", params);

const { id } = params;
  const [anime, setAnime] = useState({});
  const [episodes, setEpisodes] = useState([]);
  const [trailerUrl, setTrailerUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const fetchWithRetry = async (url, retries = 3, delay = 2000) => {
    for (let i = 0; i < retries; i++) {
      try {
        const response = await axios.get(url);
        return response.data;
      } catch (error) {
        if (
          error.response &&
          error.response.status === 429 &&
          i < retries - 1
        ) {
          console.warn(
            `Rate limit exceeded. Retrying in ${delay / 1000} seconds...`
          );
          await new Promise((resolve) => setTimeout(resolve, delay));
          delay *= 2; 
        } else {
          console.error(`Error fetching data from ${url}:`, error);
          return null;
        }
      }
    }
  };

  useEffect(() => {
    const fetchAnimeData = async () => {
      setLoading(true);
      const animeData = await fetchWithRetry(
        `https://api.jikan.moe/v4/anime/${id}`
      );
      if (animeData && animeData.data) {
        setAnime({
          title: animeData.data.title,
          backgroundImage: animeData.data.images?.jpg?.large_image_url,
          thumbnailImage: animeData.data.images?.jpg?.image_url,
          description: animeData.data.synopsis || "No description available.",
        });
      } else {
        setAnime({
          title: "Error loading anime",
          description: "Could not fetch anime details.",
        });
      }
      setLoading(false);
    };

    fetchAnimeData();
  }, [id]);

  useEffect(() => {
    const fetchEpisodesData = async () => {
      const episodesData = await fetchWithRetry(
        `https://api.jikan.moe/v4/anime/${id}/episodes`
      );
      if (episodesData && episodesData.data) {
        setEpisodes(episodesData.data);
      } else {
        setEpisodes([]);
      }
    };

    fetchEpisodesData();
  }, [id]);

  useEffect(() => {
    const fetchAnimeVideos = async () => {
      console.log("Fetching anime trailer...");
      const videosData = await fetchWithRetry(
        `https://api.jikan.moe/v4/anime/${id}/videos`
      );
      console.log("Videos data:", videosData); // Log the full response object

      // Check if the promo array exists and has videos
      if (
        videosData &&
        videosData.data &&
        videosData.data.promo &&
        videosData.data.promo.length > 0
      ) {
        // Grab the first promo video
        const trailerUrl = videosData.data.promo[0].trailer.embed_url;
        console.log("Trailer URL fetched: ", trailerUrl);
        setTrailerUrl(trailerUrl || "");
      } else {
        console.warn("No trailer URL found.");
        setTrailerUrl(""); // Set to empty string if no URL is found
      }
    };

    fetchAnimeVideos();
  }, [id]);

  if (loading) {
    return (
      <div className="text-white text-center text-xl mt-10">Loading...</div>
    );
  }

  return (
    <div key={anime.title}>
      <Nav />

      {/* Background Image / Trailer */}
      <div className="relative flex justify-center items-center pt-16">
        <div className="relative max-w-[72rem] w-full mx-auto">
          {trailerUrl ? (
            <iframe
              src={trailerUrl}
              className="w-full h-[80vh] rounded-t-lg"
              allowFullScreen
            ></iframe>
          ) : (
            anime.backgroundImage && (
              <img
                src={anime.backgroundImage}
                alt={anime.title}
                className="w-full h-[80vh] object-contain transition-opacity duration-1000 ease-in-out rounded-t-lg bg-black"
              />
            )
          )}
        </div>
        
      </div>

      {/* Modal for Trailer */}
      {isTrailerOpen && trailerUrl && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative w-[80%] max-w-2xl">
            <button
              className="absolute top-2 right-2 text-white text-2xl"
              onClick={() => {
                console.log("Closing modal");
                setIsTrailerOpen(false);
              }}
            >
              ✖
            </button>
            <iframe
              src={trailerUrl}
              className="w-full h-[400px]"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      {/* Thumbnail Image */}
      <div className="absolute pl-60 mt-[2rem]">
        {anime.thumbnailImage ? (
          <img
            src={anime.thumbnailImage}
            alt={anime.title}
            className="w-56 h-80 rounded-sm border-8 border-[#29283B] shadow-lg"
          />
        ) : (
          <div className="w-40 h-56 bg-gray-700 flex items-center justify-center text-white text-sm">
            No Thumbnail
          </div>
        )}
      </div>

      {/* Anime Details */}
      <div className="px-[11.5rem]">
        <div className="bg-[#171720] h-96 text-white pl-80 pt-4 text-left">
          <div className="mt-[2rem]">
            <h2 className="text-4xl font-bold overflow-hidden">
              {anime.title}{" "}
            </h2>
            <p className="pt-4 text-gray-300 pr-40 text-sm">
              {anime.description || "No description available."}
            </p>
          </div>
        </div>
      </div>

      {/* Episode Section */}
      <div className="text-white px-[11.5rem] mt-10">
        <div className="bg-[#171720]">
          <h2 className="text-center text-3xl font-semibold border-b border-gray-300 pb-4 pt-6 mb-6">
            {anime.title}
          </h2>

          <div className="w-full mx-auto">
            <div className="grid grid-cols-4 text-gray-100 text-xl font-semibold pb-6 px-20">
              <p className="text-left">EP</p>
              <p className="text-center">Title</p>
              <p className="text-right">Release Date</p>
              <p className="text-right">Score</p>
            </div>
          </div>

          {/* Episode Rows */}
          {episodes.length > 0 ? (
            episodes.map((ep, index) => {
              const airedDate = ep.aired ? new Date(ep.aired) : null;
              const formattedDate =
                airedDate && !isNaN(airedDate.getTime())
                  ? format(airedDate, "MMM dd, yyyy")
                  : "Unknown";
              const score = ep.score ? ep.score.toFixed(2) : "N/A";

              return (
                <div
                  key={ep.mal_id}
                  className={`grid grid-cols-4 py-3 ${
                    index % 2 !== 0 ? "bg-[#171720]" : ""
                  } px-20 bg-[#29283B] py-6`}
                >
                  <p className="text-left text-gray-300">{index + 1}</p>
                  <p className="text-center">{ep.title || "No Title"}</p>
                  <p className="text-right text-gray-400">{formattedDate}</p>
                  <p className="text-right text-white">{score}</p>
                </div>
              );
            })
          ) : (
            <div className="w-full text-center text-white py-6">
              No Episodes Available
            </div>
          )}
        </div>
      </div>

      {/* Share Section */}
      <Share />

      {/* Footer */}
      <div className="pt-16">
        <Footer />
      </div>
    </div>
  );
}

export default ThirdUi;
