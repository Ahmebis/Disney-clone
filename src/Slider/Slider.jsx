import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import Globalapi from "../Services/Globalapi";
import React, { useEffect, useState, useRef } from "react";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";
import style from "../Slider/slider.module.css";

function Slider() {
  const [movieList, setMovieList] = useState([]);
  const elementRef = useRef();
  useEffect(() => {
    getTrendingVideos();
  }, []);
  const screenWidth = window.innerWidth;
  const getTrendingVideos = () => {
    Globalapi.getTrendingVideos.then((resp) => {
      console.log(resp.data.results);
      setMovieList(resp.data.results);
    });
  };

  const sliderRight = (element) => {
    element.scrollLeft += screenWidth - 40;
  };
  const sliderLeft = (element) => {
    element.scrollLeft -= screenWidth - 40;
  };

  return (
    <div>
      <HiChevronLeft
        className="hidden  md:block text-white text-[50px] absolute mx-8 mt-[150px] cursor-pointer "
        onClick={() => sliderLeft(elementRef.current)}
      />
      <HiChevronRight
        className="hidden md:block text-white text-[50px] absolute mx-8 mt-[150px] cursor-pointer right-0"
        onClick={() => sliderRight(elementRef.current)}
      />
      <div
        className={`${style.no} flex overflow-x-scroll w-full px-16 py-4 scroll-smooth`}
        ref={elementRef}
      >
        {movieList.map((item, index) => (
          <img
            src={IMAGE_BASE_URL + item.backdrop_path}
            className="min-w-full object-cover md:h-[310px] object-left-top  rounded-md  mr-7 hover:border-[4px] border-gray-500 transition-all duration-100 ease-in"
          />
        ))}
      </div>
    </div>
  );
}

export default Slider;
