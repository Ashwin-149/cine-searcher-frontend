import axios from "axios";

const apiKey = process.env.REACT_APP_API_KEY_OMDB;

const fetch = params =>
  axios.get("/", {
    params: {
      apikey: apiKey,
      s: params.searchTerm,
      page: params.page || 1,
    },
  });

const show = movieId =>
  axios.get("/", {
    params: {
      apikey: apiKey,
      i: movieId,
    },
  });

const moviesApi = { fetch, show };

export default moviesApi;
