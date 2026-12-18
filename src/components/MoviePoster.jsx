import { useState, useEffect } from "react";

const MoviePoster = ({ src, alt, className = "" }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const showPoster = src && src !== "N/A" && !hasError;

  if (!showPoster) {
    return (
      <div
        className={`flex items-center justify-center rounded-md bg-gray-100 text-sm text-gray-500 ${className}`}
      >
        NO poster
      </div>
    );
  }

  return (
    <img
      alt={alt}
      className={`rounded-md object-cover ${className}`}
      src={src}
      onError={() => setHasError(true)}
    />
  );
};

export default MoviePoster;
