import React, { useEffect, useRef, useState } from "react";
import Globalapi from "../../Services/Globalapi";
import MovieCard from "./MovieCard";
import style from "./MovieList.module.css";
import { IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5";
import HrMovie from "./HrMovie";

function MovieList({ genresId, index_ }) {
  const [MovieList, setMovieList] = useState([]);
  const elementRef = useRef(null);

  useEffect(() => {
    getMovieByGenreId();
  }, []);

  const getMovieByGenreId = () => {
    Globalapi.getMovieByGenreId(genresId).then((resp) => {
      setMovieList(resp.data.results);
    });
  };

  const sliderLeft = (element) => {
    element.scrollLeft -= 500;
  };

  const sliderRight = (element) => {
    element.scrollLeft += 500;
  };

  return (
    <div className="relative">
      <IoChevronBackOutline
        className={`hidden md:block text-white text-[50px] absolute
          ${
            index_ % 2 === 0 ? `-mt-[40px]` : `-mt-[5px]`
          } -left-15 top-[120px] z-10 cursor-pointer`}
        onClick={() => sliderLeft(elementRef.current)}
      />

      <div
        ref={elementRef}
        className={`${style.no} flex gap-4 overflow-x-auto pt-5 px-3 pb-5 scroll-smooth`}
      >
        {MovieList.map((item, index) =>
          index_ % 2 === 0 ? (
            <HrMovie key={index} movie={item} />
          ) : (
            <MovieCard key={index} movie={item} />
          )
        )}
      </div>

      <IoChevronForwardOutline
        className={`hidden md:block text-white text-[50px] absolute
          ${
            index_ % 2 === 0 ? `-mt-[40px]` : `-mt-[5px]`
          } -right-15 top-[120px] z-10 cursor-pointer`}
        onClick={() => sliderRight(elementRef.current)}
      />
    </div>
  );
}

export default MovieList;
