import { OMDB_PAGE_SIZE, PAGE_SIZE } from "constants/constatnts";
import { QUERY_KEYS } from "constants/query";

import moviesApi from "apis/movies";
import { useQueries, useQuery } from "react-query";

export const useFetchMovies = ({ searchTerm, page = 1 }) => {
  const startIndex = (page - 1) * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE - 1;

  const firstApiPage = Math.floor(startIndex / OMDB_PAGE_SIZE) + 1;
  const lastApiPage = Math.floor(endIndex / OMDB_PAGE_SIZE) + 1;

  const apiPages =
    firstApiPage === lastApiPage ? [firstApiPage] : [firstApiPage, lastApiPage];

  const queries = useQueries(
    apiPages.map(apiPage => ({
      queryKey: [QUERY_KEYS.MOVIES, searchTerm, apiPage],
      queryFn: () => moviesApi.fetch({ searchTerm, page: apiPage }),
      enabled: Boolean(searchTerm),
      staleTime: 1000 * 60 * 5,
    }))
  );

  const isLoading = queries.some(query => query.isLoading);
  const combinedMovies = queries.flatMap(query => query.data?.Search || []);
  const totalResults = Number(queries[0]?.data?.totalResults || 0);

  const sliceStart = startIndex % OMDB_PAGE_SIZE;
  const movies = combinedMovies.slice(sliceStart, sliceStart + PAGE_SIZE);

  return {
    data: { Search: movies, totalResults },
    isLoading,
  };
};

export const useShowMovie = movieId =>
  useQuery({
    queryKey: [QUERY_KEYS.MOVIE, movieId],
    queryFn: () => moviesApi.show(movieId),
    enabled: Boolean(movieId),
  });
