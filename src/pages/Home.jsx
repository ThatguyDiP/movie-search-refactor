import { useState } from "react";

const Home = ({ movies, setMovies }) => {
  const [sort, setSort] = useState("");
  const [filter, setFilter] = useState("");

  function sortMovies(event) {
    const sortValue = event.target.value;

    if (sortValue === "A-Z") {
      const sortedMovies = [...movies].sort((a, b) =>
        a.Title.localeCompare(b.Title),
      );
      setMovies(sortedMovies);
    } else if (sortValue === "Z-A") {
      const sortedMovies = [...movies].sort((a, b) =>
        b.Title.localeCompare(a.Title),
      );
      setMovies(sortedMovies);
    } else if (sortValue === "NEWEST") {
      const sortedMovies = [...movies].sort(
        (a, b) => Number(b.Year) - Number(a.Year),
      );
      setMovies(sortedMovies);
    } else if (sortValue === "OLDEST") {
      const sortedMovies = [...movies].sort(
        (b, a) => Number(b.Year) - Number(a.Year),
      );
      setMovies(sortedMovies);
    } else if (sortValue === "RATING") {
      const sortedMovies = [...movies].sort(
        (a, b) => b.imdbRating - a.imdbRating,
      );
      setMovies(sortedMovies);
    }

    console.log(sortValue);
  }
  function filterMovies(event) {
    const filterValue = event.target.value;
    console.log(filterValue);
  }

  return (
    <main>
      <div className="controls__container">
        <select id="sort" onChange={sortMovies} defaultValue="">
          <option value="" disabled>
            Sort
          </option>
          <option value="A-Z">Alphabetical &uarr;</option>
          <option value="Z-A">Alphabetical &darr;</option>
          <option value="NEWEST">Release Date &uarr;</option>
          <option value="OLDEST">Release Date &darr;</option>
        </select>
        <select id="filter" onChange={filterMovies} defaultValue="">
          <option value="" disabled>
            Filter by
          </option>
          <option value="ALL">All</option>
          <option value="movie">Movie</option>
          <option value="series">Series</option>
        </select>
      </div>
      <div className="results">
        {movies.map((movie) => (
          <p key={movie.imdbID}>{movie.Title}</p>
        ))}
      </div>
    </main>
  );
};

export default Home;
