import { useState } from "react";

import { useFetchMovies } from "hooks/reactQuery/useMoviesApi";
import useSearchStore from "stores/useSearchStore";

import MovieCard from "./MovieCard";
import MovieDetailsModal from "./MovieDetailsModal";

const MovieList = () => {
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const searchKey = useSearchStore(state => state.searchKey);

  const { data: { Search = [] } = {}, isLoading } = useFetchMovies({
    searchTerm: searchKey,
  });
  console.log(Search);

  if (isLoading) return <p>Loading...</p>;

  return (
    <>
      <div className="mx-12 grid grid-cols-2 gap-4 p-4 md:grid-cols-3 lg:grid-cols-4">
        {Search.map(movie => (
          <MovieCard
            handleViewDetails={() => setSelectedMovieId(movie.imdbID)}
            key={movie.imdbID}
            {...movie}
          />
        ))}
      </div>
      {selectedMovieId && (
        <MovieDetailsModal
          isOpen={Boolean(selectedMovieId)}
          movieId={selectedMovieId}
          onClose={() => setSelectedMovieId(null)}
        />
      )}
    </>
  );
};
export default MovieList;
