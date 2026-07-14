import React from "react";
import Nav from "../../Nav/Nav";
import Footer from "../../Footer/Footer";
import Logo from "../../imgs/Logo.png";

function About() {
  return (
    <div>
      <Nav />
      <div className="px-96 py-40">
        <div className=" py-11 h-auto bg-[#171720]">
          <div className="border-b-2 border-gray-300 w-full pb-4">
            <h1 className=" text-3xl text-center text-white font-bold ">
              About
            </h1>
          </div>
          {/* Adjust the padding for better positioning */}
          <div className="pt-4">
            <img src={Logo} alt="Logo" className="w-36 mx-auto" />
          </div>
          <div className="px-11">
            <p className="text-white text-center pt-4 text-sm">
              At <span className="font-bold">Owaranai Anime</span>, we strive to bring the world of anime closer to
              you. Whether you're a seasoned otaku or just starting your anime
              journey, we offer an immersive experience where you can explore,
              discover, and celebrate the magic of anime. From timeless classics
              to the latest releases, our platform provides an extensive
              collection that caters to all tastes and interests.
            </p>
            <p className="text-white text-center pt-4 text-sm">
              Our goal is simple: to connect fans with their favorite anime in a
              way that's fun, informative, and accessible. We provide detailed
              anime information, trailers, ratings, and insightful content that
              brings out the best in the anime world.
            </p>
            <p className="text-white text-center pt-4 text-sm">
            Join us and dive into an endless adventure of animation, stories, and unforgettable characters. At Owaranai Anime, the journey never ends! 🚀🎥
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default About;
