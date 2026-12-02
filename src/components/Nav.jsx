const apiKey = import.meta.env.VITE_OMDB_KEY;

const Nav = () => {
  function handleSearch() {
    const typedText = document.querySelector("#movie__search").value;
    const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${typedText}`;
    console.log(typedText,url);
    
  }

  return (
    <div className="nav__container">
      <img
        className="logo"
        src="./assets/movie_search_logo.svg"
        alt="Movie search logo"
      />
      <div className="search__group">
        <div className="search__input-wrapper">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input id="movie__search" type="search" />
          <button className="btn" onClick={handleSearch}>
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default Nav;
