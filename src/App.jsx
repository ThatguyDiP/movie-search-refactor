import "./App.css";
import Layout from "./pages/Layout";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import MovieCard from "./components/MovieCard";
import { useState } from "react";

function App() {
  const [movies, setMovies] = useState([]);
  console.log(movies);

  return (
    <>
      <Layout />
      <Nav setMovies={setMovies} />
      <Home movies={movies} setMovies={setMovies} />
      <MovieCard />
      <MovieDetails />
      <Footer />
    </>
  );
}

export default App;
