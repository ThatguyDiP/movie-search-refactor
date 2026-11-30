const apiKey = import.meta.env.VITE_OMDB_API_KEY;
console.log(apiKey);

  const Home = () => {
  return (
    <main>
      <div class="controls__container">
        <select id="sort" onchange="sortMovies(event)">
          <option value="" disabled selected>
            Sort
          </option>
          <option value="A-Z">Alphabetical &uarr;</option>
          <option value="Z-A">Alphabetical &darr;</option>
          <option value="NEWEST">Release Date &uarr;</option>
          <option value="OLDEST">Release Date &darr;</option>
        </select>
        <select id="filter" onchange="filterMovies(event)">
          <option value="" disabled selected>
            Filter by
          </option>
          <option value="ALL">All</option>
          <option value="movie">Movie</option>
          <option value="series">Series</option>
        </select>
      </div>
      <div class="results"></div>
    </main>
  );
};

export default Home;
