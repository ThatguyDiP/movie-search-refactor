import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import movie_search_logo from "../assets/movie_search_logo.svg";
const apiKey = import.meta.env.VITE_OMDB_KEY;

const Nav = ({ setMovies,setAllMovies }) => {
  function handleSearch() {
    const typedText = document.querySelector("#movie__search").value;
    const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${typedText}`;
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        setMovies(data.Search);
        setAllMovies(data.Search);
      });
  }

  return (
    <div className="nav__container">
      <img
        className="logo"
        src={movie_search_logo}
        alt="Movie search logo"
      />
      <div className="search__group">
        <div className="search__input-wrapper">
          <FontAwesomeIcon icon={faMagnifyingGlass} />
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

