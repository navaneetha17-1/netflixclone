import React from 'react';
import './MovieCard.css';

const MovieCard = ({ movie, isLarge = false, onClick }) => {
  const imageBaseUrl = 'https://image.tmdb.org/t/p/original';
  const posterPath = isLarge 
    ? movie?.backdrop_path || movie?.poster_path
    : movie?.poster_path || movie?.backdrop_path;

  const handleClick = () => {
    if (onClick) {
      onClick(movie);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      className={`movie-card ${isLarge ? 'movie-card--large' : ''}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${movie?.title || movie?.name}`}
    >
      {posterPath ? (
        <img
          src={`${imageBaseUrl}${posterPath}`}
          alt={movie?.title || movie?.name || 'Movie poster'}
          loading="lazy"
        />
      ) : (
        <div className="movie-card__placeholder">
          <span>No Image</span>
        </div>
      )}
    </div>
  );
};

export default MovieCard;
