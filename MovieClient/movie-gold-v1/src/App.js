import logo from './logo.svg';
import './App.css';
import axios from './api/axiosConfig';
import { useEffect, useState } from 'react';
import Layout from './component/Layout';
import {Route, Routes} from "react-router-dom";
import Home from './component/home/Home';
import Header from './component/header/Header';
import Trailer from './component/trailer/Trailer';
import Reviews from './component/reviews/Reviews';

function App() {
  const [movies, setMovies] = useState([]);
  const [movie, setMovie] = useState({});
  const [reviews, setReviews] = useState([]);

  const getMovies = async () => {
    try{
        const response = await axios.get('api/v1/movies');
        console.log(response.data);
        setMovies(response.data);
    }catch(error){
      console.log(error);
    }
  }

  const getMovieData = async (movieId) => {
    try{
        const response = await axios.get(`/api/v1/movies/${movieId}`);
        const singleMovie = response.data;
        console.log(singleMovie);
        
        setMovie(singleMovie);
        
        // 🛠️ FIX: Defensively look for reviewIds or reviews, and default to [] if neither exists
        const movieReviews = singleMovie.reviewIds || singleMovie.reviews || [];
        setReviews(movieReviews);
    
    }catch(error){
      console.log(error);
    }
  }

  useEffect(()=>{
    getMovies();
  },[])
  
  return (
    <div className="App">
      <Header/>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route path="/" element={<Home movies={movies} />} />
          <Route path="/Trailer/:ytTrailerId" element={<Trailer/>} />  
          <Route path="/Reviews/:movieId" element= {<Reviews getMovieData={getMovieData} movie={movie} reviews={reviews} setReviews={setReviews} />} />
        </Route>
      </Routes>
    </div>
  );
}
export default App;