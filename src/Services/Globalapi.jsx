import axios from "axios";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = "a10f57cb93d94829f2d2e1bdc931f86d";

const getTrendingVideos = axios.get(
  `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=1`
);

const getMovieByGenreId = (id) =>
  axios.get(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=en-US&with_genres=${id}`
  );

export default {
  getTrendingVideos,
  getMovieByGenreId,
};
