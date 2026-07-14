import React from 'react'
import Saitama from './Saitama.gif'
import shareButtons from "../ShareOptions/ShareBtn/shareButtons";

function Share() {
  return (
    <div>
        <div className="flex items-center justify-between pl-52 pt-24 pb-11">
        {/* Left Section */}
        <div className="flex items-center gap-4 ">
          <img
            src={Saitama}
            alt="Profile"
            className="rounded-full w-16 h-16 object-cover"
          />
          <div>
            <p className="text-white text-lg">
              Share <span className="font-bold">Owaranai Anime</span>
            </p>
            <p className="text-gray-400 text-sm">with your friends</p>
          </div>
        </div>

        {/* Right Section - Social Buttons */}
        <div className="flex gap-3 pr-96">
          {shareButtons.map((button, index) => (
            <button
              key={index}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-white font-medium transition ${button.bgColor}`}
            >
              <img src={button.image} alt={button.name} className="w-5 h-5" />
              {button.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Share