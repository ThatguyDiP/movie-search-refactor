import "./App.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

const apiKey = import.meta.env.VITE_OMDB_KEY;
function App() {
  const [movies, setMovies] = useState([]);
  const [allMovies, setAllMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  useEffect(() => {
    const words = ["batman", "star", "love", "night", "war", "city"];
    const word = words[Math.floor(Math.random() * words.length)];
    const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${word}`;
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        setMovies(data.Search);
        setAllMovies(data.Search);
      });
  }, []);

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Nav setMovies={setMovies} setAllMovies={setAllMovies} setLoading={setLoading} setSearched={setSearched} />
              <Home movies={movies} setMovies={setMovies} allMovies={allMovies} loading={loading} searched={searched} />

            </>}
        />
        <Route path="/movie/:imdbID" element={<MovieDetails />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
