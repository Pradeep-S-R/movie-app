import React from 'react';
import './Hero.css';
// 1. Core structural components for the clean slider engine
import "react-responsive-carousel/lib/styles/carousel.min.css"; 
import { Carousel } from 'react-responsive-carousel';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCirclePlay } from '@fortawesome/free-solid-svg-icons';
import { Link,useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';

const Hero = ({movies}) => {

    const navigate = useNavigate();

    function reviews(movieId){
        navigate(`/Reviews/${movieId}`);
    }
  return (
    <div className='movie-carousel-container'>
        {/* 2. Configure properties directly via native clean HTML attributes */}
        <Carousel 
            showThumbs={false}
            autoPlay={true}
            infiniteLoop={true}
            showStatus={false}
            showIndicators={true}
            interval={4000}
        >
            {movies?.map((movie) => {
                const trailerId = movie.trailerLink ? movie.trailerLink.substring(movie.trailerLink.length - 11) : "";

                return (
                    <div key={movie.imdbId} className="movie-card-container">
                        <div className="movie-card" style={{"--img": `url(${movie.backdrops?.length > 0 ? movie.backdrops[0] : ''})`}}>
                            <div className="movie-details">
                                <div className="movie-poster">
                                    <img src={movie.poster} alt={movie.title} />
                                </div>
                                <div className="movie-title">
                                    <h4>{movie.title}</h4>
                                </div>
                                <div className="movie-buttons-container">
                                    <Link to={`/Trailer/${trailerId}`} className="play-button-link">
                                        <div className="play-button-icon-container">
                                            <FontAwesomeIcon className="play-button-icon" icon={faCirclePlay} />
                                        </div>
                                    </Link>

                                    <div className="reviews-button-container">
                                        <Button variant="info" onClick={()=> reviews(movie.imdbId)} className="reviews-button">Reviews</Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            })}
        </Carousel>
    </div>
  )
}

export default Hero;