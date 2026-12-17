import { useShowMovie } from "hooks/reactQuery/useMoviesApi";
import { Modal, Typography } from "neetoui";

const { Header, Body } = Modal;

const MovieDetailsModal = ({ isOpen, onClose, movieId }) => {
  const { data: movie = {} } = useShowMovie(movieId);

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

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <Header description={Genre}>
        <Typography id="movieModalTitle" style="h2">
          {Title}
        </Typography>
      </Header>
      <Body className="space-y-2">
        {Poster && Poster !== "N/A" && <img alt={Title} src={Poster} />}
        <Typography lineHeight="normal" style="body2">
          {Plot || "No plot available."}
        </Typography>
        <p>Year: {Year}</p>
        <p>Director: {Director}</p>
        <p>Actors: {Actors}</p>
        <p>Box Office: {BoxOffice}</p>
        <p>Language: {Language}</p>
        <p>Rated: {Rated}</p>
        <p>Runtime: {Runtime}</p>
      </Body>
    </Modal>
  );
};

export default MovieDetailsModal;
