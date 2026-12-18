import { useEffect, useState } from "react";

import { useFetchMovies } from "hooks/reactQuery/useMoviesApi";
import useSearchStore from "stores/useSearchStore";

import MovieCard from "./MovieCard";
import MovieDetailsModal from "./MovieDetailsModal";
import PageLoader from "./PageLoader";
import SearchBar from "./SearchBar";
import ViewHistory from "./ViewHistory";

const HISTORY_STORAGE_KEY = "moviesInHistory";
const LAST_VISITED_KEY = "lastVisitedId";

const MovieList = () => {
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const [lastVisitedId, setLastVisitedId] = useState(() =>
    localStorage.getItem(LAST_VISITED_KEY)
  );

  const [moviesInHistory, setMoviesInHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY);

      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const searchKey = useSearchStore(state => state.searchKey);

  useEffect(() => {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(moviesInHistory));
  }, [moviesInHistory]);

  useEffect(() => {
    if (lastVisitedId) {
      localStorage.setItem(LAST_VISITED_KEY, lastVisitedId);
    }
  }, [lastVisitedId]);

  const { data: { Search = [] } = {}, isLoading } = useFetchMovies({
    searchTerm: searchKey,
  });

  const handleViewDetails = ({ imdbID, Title }) => {
    setSelectedMovieId(imdbID);
    setLastVisitedId(imdbID);
    if (!moviesInHistory.some(movie => movie.imdbID === imdbID)) {
      setMoviesInHistory(prev => [{ imdbID, Title }, ...prev]);
    }
  };

  return (
    <div className="flex w-full">
      <div className="my-5 min-h-screen w-8/12 bg-page-bg-white pr-2">
        <SearchBar />
        {isLoading ? (
          <PageLoader />
        ) : (
          <div className="mx-12 grid grid-cols-2 gap-4 p-4 md:grid-cols-3 lg:grid-cols-4">
            {Search.map(movie => (
              <MovieCard
                handleViewDetails={() => handleViewDetails(movie)}
                key={movie.imdbID}
                {...movie}
              />
            ))}
          </div>
        )}
        {selectedMovieId && (
          <MovieDetailsModal
            isOpen={Boolean(selectedMovieId)}
            movieId={selectedMovieId}
            onClose={() => setSelectedMovieId(null)}
          />
        )}
      </div>
      <ViewHistory
        className="w-4/12 pl-2"
        lastVisitedId={lastVisitedId}
        moviesInHistory={moviesInHistory}
      />
    </div>
  );
};
export default MovieList;
