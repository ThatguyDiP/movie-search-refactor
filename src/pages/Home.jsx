import MovieCard from "../components/MovieCard";
import SkeletonCard from "../components/SkeletonCard";

const Home = ({ movies, setMovies, allMovies, loading, searched }) => {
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
        (a, b) => Number(b.Year.slice(0, 4)) - Number(a.Year.slice(0, 4)),
      );
      setMovies(sortedMovies);
    } else if (sortValue === "OLDEST") {
      const sortedMovies = [...movies].sort(
        (a, b) => Number(a.Year.slice(0, 4)) - Number(b.Year.slice(0, 4)),
      );
      setMovies(sortedMovies);
    }
  }
  function filterMovies(event) {
    const filterValue = event.target.value;
    if (filterValue === "series") {
      const filteredMovies = allMovies.filter((m) => m.Type === "series");
      setMovies(filteredMovies);
    } else if (filterValue === "movie") {
      const filteredMovies = allMovies.filter((m) => m.Type === "movie");
      setMovies(filteredMovies);
    } else if (filterValue === "ALL") {
      setMovies(allMovies);
    }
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
      <>
        {searched && !loading && movies.length === 0 && (
          <p className="no-results">No movies found</p>
        )}
        <div className="results">
          {loading
            ? [1, 2, 3, 4, 5, 6].map((n) => <SkeletonCard key={n} />)
            : (movies || []).map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
        </div>
      </>
    </main>
  );
};

export default Home;
