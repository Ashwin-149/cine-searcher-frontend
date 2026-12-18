import { useShowMovie } from "hooks/reactQuery/useMoviesApi";
import { Modal, Typography, Tag } from "neetoui";

import MoviePoster from "./MoviePoster";
import PageLoader from "./PageLoader";

const { Header, Body } = Modal;

const MovieDetailsModal = ({ isOpen, onClose, movieId }) => {
  const { data: movie = {}, isLoading } = useShowMovie(movieId);

  const {
    Title,
    Year,
    Plot,
    Poster,
    Genre,
    Director,
    Actors,
    BoxOffice,
    Language,
    Rated,
    Runtime,
  } = movie;

  if (isLoading) {
    return <PageLoader />;
  }

  return (
    <Modal
      className="movie-details-modal"
      isOpen={isOpen}
      size="large"
      onClose={onClose}
    >
      <Header
        description={
          Genre && (
            <div className="mt-2 flex flex-wrap gap-2">
              {Genre.split(", ").map(tag => (
                <Tag key={tag} label={tag} style="secondary" type="solid" />
              ))}
            </div>
          )
        }
      >
        <Typography className="font-bold" id="movieModalTitle" style="h2">
          {Title}
        </Typography>
      </Header>
      <Body
        className="flex flex-col gap-12
       sm:flex-row"
      >
        <MoviePoster
          alt={Title}
          className="mx-auto h-72 w-48 shrink-0 sm:mx-0"
          src={Poster}
        />
        <div className="space-y-3">
          <Typography
            className="italic text-gray-600"
            lineHeight="normal"
            style="body2"
          >
            {Plot || "No plot available."}
          </Typography>
          <div className="space-y-1 text-sm">
            <p>
              <span className="font-semibold">Director: </span>
              {Director}
            </p>
            <p>
              <span className="font-semibold">Actors: </span>
              {Actors}
            </p>
            <p>
              <span className="font-semibold">Box Office: </span>
              {BoxOffice}
            </p>
            <p>
              <span className="font-semibold">Year: </span>
              {Year}
            </p>
            <p>
              <span className="font-semibold">Runtime: </span>
              {Runtime}
            </p>
            <p>
              <span className="font-semibold">Language: </span>
              {Language}
            </p>
            <p>
              <span className="font-semibold">Rated: </span>
              {Rated}
            </p>
          </div>
        </div>
      </Body>
    </Modal>
  );
};

export default MovieDetailsModal;
