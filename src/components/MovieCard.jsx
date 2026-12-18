import { Button, Typography } from "neetoui";

import MoviePoster from "./MoviePoster";

const MovieCard = ({
  Title: movieTitle,
  Type: movieType,
  Year: yearOfRelease,
  Poster: posterUrl,
  handleViewDetails,
}) => (
  <div className="flex h-full min-h-0 w-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
    <div className="min-h-0 w-full flex-1 overflow-hidden">
      <MoviePoster
        alt={movieTitle}
        className="h-full w-full object-cover"
        src={posterUrl}
      />
    </div>
    <div className="flex shrink-0 flex-col items-start gap-0.5 p-2">
      <Typography className="line-clamp-1 font-bold text-gray-900" style="h5">
        {movieTitle}
      </Typography>
      <Typography className="capitalize text-gray-500" style="body3">
        {movieType} &bull; {yearOfRelease}
      </Typography>
      <Button
        className="decoration-blue-900 decoration-4 mt-1 bg-gray-100 px-3 py-1 text-xs font-semibold text-bold-blue underline"
        label="View details"
        size="small"
        style="text"
        onClick={handleViewDetails}
      />
    </div>
  </div>
);

export default MovieCard;
