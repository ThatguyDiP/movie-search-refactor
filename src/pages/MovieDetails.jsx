import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
const MovieDetails = () => {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
useEffect(() => {
  function handleKey(event) {
    if (event.key === "Backspace") {
      navigate(-1);
    }
  }
document.addEventListener("keydown", handleKey);
return () => {
  document.removeEventListener("keydown", handleKey);
};
}, []);
  useEffect(() => {
    fetch(
      `https://www.omdbapi.com/?i=${imdbID}&apikey=${import.meta.env.VITE_OMDB_KEY}`,
    )
      .then((response) => response.json())
      .then((data) => {
        setMovie(data);
      });
  }, [imdbID]);
  if (!movie) {
    return (
      <div className="results">
        <div className="loading-bar">
  <div className="loading-bar__fill"></div>
</div>
      </div>
    );
  }
  return (
    <>
      <div className="movie-details">
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="movie-details__img"
        />
        <div className="movie-details__info">
          <h1 className="movie-details__title">
            {movie.Title.split(":").map((part, index) => (
              <span key={index}>
                {part}
                <br />
              </span>
            ))}
          </h1>
          <p>{movie.Plot}</p>
          <p>Year: {movie.Year}</p>
          <p>Genre: {movie.Genre}</p>
          <p>Director: {movie.Director}</p>
          <p>Actors: {movie.Actors}</p>
          <p>IMDB Rating: {movie.imdbRating}</p>
        </div>
      </div>
      <div className="back-btn__wrapper">
        <button className="back-btn" onClick={() => navigate(-1)}>
          &larr;Back
        </button>
      </div>
    </>
  );
};

export default MovieDetails;
