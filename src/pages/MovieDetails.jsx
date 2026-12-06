import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
const MovieDetails = () => {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  useEffect(() => {
    fetch(
      `https://www.omdbapi.com/?i=${imdbID}&apikey=${import.meta.env.VITE_OMDB_KEY}`,
    )
    .then((response) => response.json())
    .then((data) => {
      setMovie(data)
    });
  }, [imdbID]);
  if (!movie) {
    return (
      <div className="loading-bar">
        <div className="loading-bar__fill"></div>
      </div>
    );
  }
  return <div className="movie-details">
    <img src={movie.Poster} alt={movie.Title} className="movie-details__img" />
    <h1 className="movie-details__title">{movie.Title.split(":").map((part, index) => <span key={index}>{part}<br /></span>)}</h1>
    <p>{movie.Plot}</p> 
    <p>Year: {movie.Year}</p>
    <p>Genre: {movie.Genre}</p>
    <p>Director: {movie.Director}</p>
    <p>Actors: {movie.Actors}</p>
    <p>IMDB Rating: {movie.imdbRating}</p>
  </div>;
};

export default MovieDetails;
