import { Button, Typography } from "neetoui";

import MoviePoster from "./MoviePoster";

const MovieCard = ({
  Title: movieTitle,
  Type: movieType,
  Year: yearOfRelease,
  Poster: posterUrl,
  handleViewDetails,
}) => (
  <div className="flex h-full min-h-0 w-full flex-col overflow-hidden rounded-xl border border-gray-100 bg-white p-3 shadow-md">
    <div className="flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden px-4 pt-2">
      <MoviePoster
        alt={movieTitle}
        className="h-full w-auto max-w-[75%] rounded object-contain"
        src={posterUrl}
      />
    </div>
    <div className="mt-2 flex shrink-0 flex-col items-start gap-1">
      <Typography className="line-clamp-2 font-bold text-gray-900" style="h5">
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
