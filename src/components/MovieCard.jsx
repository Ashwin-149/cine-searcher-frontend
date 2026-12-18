import { Button, Typography } from "neetoui";

import MoviePoster from "./MoviePoster";

const MovieCard = ({
  Title: movieTitle,
  Type: movieType,
  Year: yearOfRelease,
  Poster: posterUrl,
  handleViewDetails,
}) => (
  <div className="flex w-full flex-col rounded-xl border border-gray-200 bg-white shadow-lg">
    <MoviePoster alt={movieTitle} className="h-64 w-full" src={posterUrl} />
    <div className="mt-2.5 flex flex-1 flex-col items-start gap-0.5 p-2">
      <Typography className="line-clamp-2 font-bold text-gray-900" style="h5">
        {movieTitle}
      </Typography>
      <Typography className="capitalize text-gray-500" style="body3">
        {movieType} &bull; {yearOfRelease}
      </Typography>
      <Button
        className="decoration-blue-900 decoration-4 mt-auto bg-gray-100 px-3 py-1 text-xs font-semibold text-bold-blue underline"
        label="View details"
        size="small"
        style="text"
        onClick={handleViewDetails}
      />
    </div>
  </div>
);

export default MovieCard;
