import React, { useState, useEffect } from 'react';
import axios from '../api/tmdb';
import Loader from './Loader';
import ErrorState from './ErrorState';
import './Modal.css';

const MovieModal = ({ movie, onClose }) => {
  const [movieDetails, setMovieDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!movie) return;

    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(`/movie/${movie.id}`);
        setMovieDetails(response.data);
      } catch (err) {
        console.error('Error fetching movie details:', err);
        setError(err.message || 'Failed to load movie details');
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [movie]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  useEffect(() => {
    if (movie) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [movie]);

  if (!movie) return null;

  const imageBaseUrl = 'https://image.tmdb.org/t/p/original';
  const backdropPath = movieDetails?.backdrop_path || movie?.backdrop_path || movie?.poster_path;
  const posterPath = movieDetails?.poster_path || movie?.poster_path;

  const formatRuntime = (minutes) => {
    if (!minutes) return 'N/A';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).getFullYear();
  };

  return (
    <div className="modal" onClick={handleBackdropClick}>
      <div className="modal__content">
        <button
          className="modal__close"
          onClick={onClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        {loading ? (
          <div className="modal__loader">
            <Loader />
          </div>
        ) : error ? (
          <ErrorState message="Failed to load movie details" />
        ) : (
          <>
            <div
              className="modal__backdrop"
              style={{
                backgroundImage: backdropPath
                  ? `linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.9) 100%), url(${imageBaseUrl}${backdropPath})`
                  : 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.9) 100%)',
                backgroundSize: 'cover',
                backgroundPosition: 'center center',
              }}
            >
              <div className="modal__info">
                <h1 className="modal__title">
                  {movieDetails?.title || movie?.title || movie?.name || movie?.original_name}
                </h1>
                <div className="modal__meta">
                  <span className="modal__rating">
                    ⭐ {movieDetails?.vote_average?.toFixed(1) || movie?.vote_average?.toFixed(1) || 'N/A'}
                  </span>
                  <span className="modal__year">
                    {formatDate(movieDetails?.release_date || movie?.release_date)}
                  </span>
                  <span className="modal__runtime">
                    {formatRuntime(movieDetails?.runtime)}
                  </span>
                </div>
                <p className="modal__overview">
                  {movieDetails?.overview || movie?.overview || 'No overview available.'}
                </p>
                <div className="modal__buttons">
                  <button className="modal__button modal__button--play">
                    ▶ Play
                  </button>
                  <button className="modal__button modal__button--list">
                    + My List
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MovieModal;
