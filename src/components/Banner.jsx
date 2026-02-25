import React, { useState, useEffect } from 'react';
import axios from '../api/tmdb';
import { requests } from '../api/requests';
import { truncate } from '../utils/truncate';
import Loader from './Loader';
import ErrorState from './ErrorState';
import './Banner.css';

const Banner = ({ onSelectMovie }) => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBannerMovie = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(requests.fetchTrending);
        const movies = response.data.results || [];
        
        // Pick a random movie from trending
        if (movies.length > 0) {
          const randomMovie = movies[Math.floor(Math.random() * movies.length)];
          setMovie(randomMovie);
        }
      } catch (err) {
        console.error('Error fetching banner movie:', err);
        setError(err.message || 'Failed to load featured movie');
      } finally {
        setLoading(false);
      }
    };

    fetchBannerMovie();
  }, []);

  const handleMoreInfo = () => {
    if (movie && onSelectMovie) {
      onSelectMovie(movie);
    }
  };

  const imageBaseUrl = 'https://image.tmdb.org/t/p/original';
  const backdropPath = movie?.backdrop_path || movie?.poster_path;

  if (loading) {
    return (
      <header className="banner">
        <Loader />
      </header>
    );
  }

  if (error || !movie) {
    return (
      <header className="banner">
        <ErrorState message="Failed to load featured movie" />
      </header>
    );
  }

  return (
    <header
      className="banner"
      style={{
        backgroundImage: backdropPath
          ? `linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%), url(${imageBaseUrl}${backdropPath})`
          : 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.9) 100%)',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
      }}
    >
      <div className="banner__contents">
        <h1 className="banner__title">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>
        <div className="banner__buttons">
          <button className="banner__button banner__button--play">
            ▶ Play
          </button>
          <button
            className="banner__button banner__button--info"
            onClick={handleMoreInfo}
          >
            ℹ️ More Info
          </button>
        </div>
        <h1 className="banner__description">
          {truncate(movie?.overview || '', 150)}
        </h1>
      </div>
      <div className="banner--fadeBottom" />
    </header>
  );
};

export default Banner;
