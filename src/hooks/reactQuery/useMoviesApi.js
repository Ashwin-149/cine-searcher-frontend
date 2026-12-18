import { QUERY_KEYS } from "constants/query";

import moviesApi from "apis/movies";
import { useQuery } from "react-query";

export const useFetchMovies = params =>
  useQuery({
    queryKey: [QUERY_KEYS.MOVIES, params],
    queryFn: () => moviesApi.fetch(params),
    enabled: !!params.searchTerm,
  });

export const useShowMovie = movieId =>
  useQuery({
    queryKey: [QUERY_KEYS.MOVIE, movieId],
    queryFn: () => moviesApi.show(movieId),
    enabled: Boolean(movieId),
  });
