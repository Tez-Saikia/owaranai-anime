import React from "react";
import Logo from "../imgs/Logo.png";

function Footer() {
  return (
    <div className="bg-[#171720]  py-6 text-center">
      <div className="flex justify-center items-center">
        <img src={Logo} alt="" className="w-32 " />
      </div>

      <p className="text-sm text-white  px-52">
        Owaranai Anime is your ultimate destination for exploring the rich world
        of anime. From timeless Studio Ghibli classics to the latest trending
        anime series, we offer a comprehensive collection that caters to every
        anime enthusiast. Whether you're searching for a new favorite or
        revisiting an old classic, our platform ensures you have access to the
        best titles, trailers, and information. Immerse yourself in captivating
        stories, unforgettable characters, and stunning animation
      </p>
      <p className="text-xs text-gray-500 pt-6">
        Copyright © 2025 <span className="font-bold">Owaranai Anime</span>. All
        Rights Reserved
      </p>
    </div>
  );
}

export default Footer;
