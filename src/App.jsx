import "./App.css";
import Layout from "./pages/Layout";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

function App() {
  const [movies, setMovies] = useState([]);
  const [allMovies, setAllMovies] = useState([]);

  return (
    <>
      <Layout />
      <Nav setMovies={setMovies} setAllMovies={setAllMovies} />
      <Routes>
        <Route
          path="/"
          element={
            <Home movies={movies} setMovies={setMovies} allMovies={allMovies} />
          }
        />
        <Route path="/movie/:imdbID" element={<MovieDetails />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
