import React from "react";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

function MovieCard({ movie }) {
  return (
    <div className="w-[150px] shrink-0">
      <img
        src={IMAGE_BASE_URL + movie.poster_path}
        className="w-full h-auto object-cover rounded-md hover:border-[3px] border-gray-400 hover:scale-110
         transition-all duration-150 ease-in cursor-pointer "
      />
    </div>
  );
}

export default MovieCard;
