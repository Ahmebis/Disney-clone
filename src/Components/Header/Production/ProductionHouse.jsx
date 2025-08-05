import React from "react";
import disney from "/src/assets/disney.png";
import marvel from "/src/assets/marvel.png";
import pixar from "/src/assets/pixar.png";
import starwar from "/src/assets/starwar.png";
import nationalGeographic from "/src/assets/nationalG.png";
import disneyV from "/src/assets/Videos/disney.mp4";
import starwarV from "/src/assets/Videos/star-wars.mp4";
import marvelV from "/src/assets/Videos/marvel.mp4";
import nationalGeographicV from "/src/assets/Videos/national-geographic.mp4";
import pixarV from "/src/assets/Videos/pixar.mp4";
function ProductionHouse() {
  const productionHouseList = [
    { id: 1, image: disney, video: disneyV },
    { id: 2, image: marvel, video: marvelV },
    { id: 3, image: pixar, video: pixarV },
    { id: 4, image: starwar, video: starwarV },
    { id: 5, image: nationalGeographic, video: nationalGeographicV },
  ];
  return (
    <div className="flex gap-2 md:gap-5 p-2 px-5 md:px-16">
      {productionHouseList.map((item) => (
        <div
          className="border-[2px] border-gray-600 rounded-lg hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer relative
         shadow-xl shadow-gray-800"
        >
          <video
            src={item.video}
            autoPlay
            loop
            playsInline
            muted
            className=" absolute top-0 rounded-md z-0 opacity-0 hover:opacity-50"
          />
          <img src={item.image} className="w-full  z-[1]" />
        </div>
      ))}
    </div>
  );
}

export default ProductionHouse;
