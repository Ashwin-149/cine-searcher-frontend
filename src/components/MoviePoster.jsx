import { useEffect, useState } from "react";

import { DEFAULT_POSTER_URL } from "./constants";

const MoviePoster = ({ alt, className, src }) => {
  const [imgSrc, setImgSrc] = useState(
    !src || src === "N/A" ? DEFAULT_POSTER_URL : src
  );

  useEffect(() => {
    setImgSrc(!src || src === "N/A" ? DEFAULT_POSTER_URL : src);
  }, [src]);

  const handleError = () => {
    if (imgSrc !== DEFAULT_POSTER_URL) {
      setImgSrc(DEFAULT_POSTER_URL);
    }
  };

  return (
    <img alt={alt} className={className} src={imgSrc} onError={handleError} />
  );
};

export default MoviePoster;
