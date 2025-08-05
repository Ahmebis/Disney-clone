import React from "react";
import GenersList from "./Constant/GenersList";
import MovieList from "./MovieList";

function GenreMovie({ genres, index }) {
  return (
    <div>
      {genres.slice(0, 5).map((item, index) => (
        <div className="p-8 px-8 md:px-16">
          <h2 className="text-[20px] font-bold text-white ">{item.name}</h2>
          <MovieList genresId={item.id} index_={index} />
        </div>
      ))}
    </div>
  );
}

export default GenreMovie;
