import './App.css'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import MovieCard from './components/MovieCard'

function App() {
  

  return (
    <>
    <Nav />
    <Home />
    <MovieCard />
    <MovieDetails />
    <Footer />
    </>
  )
}

export default App
