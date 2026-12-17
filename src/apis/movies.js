import axios from "axios";

const apiKey = process.env.REACT_APP_API_KEY_OMDB;

const fetch = params =>
  axios.get("/", {
    params: {
      apikey: apiKey,
      s: params.searchTerm,
    },
  });

const moviesApi = { fetch };

export default moviesApi;
