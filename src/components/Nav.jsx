const Nav = () => {

   function handleSearch() {
     console.log("clicked");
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
