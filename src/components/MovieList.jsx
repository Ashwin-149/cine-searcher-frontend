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
    <div className="flex h-screen w-full overflow-hidden">
      <div className="flex h-full w-8/12 flex-col overflow-hidden bg-very-light-grey py-4 pr-2">
        <SearchBar />
        {isLoading ? (
          <PageLoader />
        ) : (
          <div className="mx-8 grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-4 overflow-hidden p-4 md:grid-cols-3 lg:grid-cols-4">
            {Search.slice(0, 8).map(movie => (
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
        className="h-full w-4/12 overflow-hidden pl-2"
        lastVisitedId={lastVisitedId}
        moviesInHistory={moviesInHistory}
      />
    </div>
  );
};

export default MovieList;
