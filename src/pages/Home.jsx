const Home = ({ movies }) => {
  const[sort, setSort] = useState("");
  const[filter, setFilter] = useState("");

  function sortMovies(event) {
    const sortValue = event.target.value;

  }
  function filterMovies(event) {
    const filterValue = event.target.value;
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
