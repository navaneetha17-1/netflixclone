import React, { useState, useEffect } from 'react';
import axios from '../api/tmdb';
import MovieCard from './MovieCard';
import Loader from './Loader';
import ErrorState from './ErrorState';
import './Row.css';

const Row = ({ title, fetchUrl, isLarge = false, onSelectMovie }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(fetchUrl);
        setMovies(response.data.results || []);
      } catch (err) {
        console.error(`Error fetching ${title}:`, err);
        setError(err.message || 'Failed to load movies');
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [fetchUrl, title]);

  if (loading) {
    return (
      <div className="row">
        <h2 className="row__title">{title}</h2>
        <div className="row__loader">
          <Loader />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="row">
        <h2 className="row__title">{title}</h2>
        <ErrorState message={`Failed to load ${title.toLowerCase()}`} />
      </div>
    );
  }

  return (
    <div className="row">
      <h2 className="row__title">{title}</h2>
      <div className="row__posters">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            isLarge={isLarge}
            onClick={onSelectMovie}
          />
        ))}
      </div>
    </div>
  );
};

export default Row;
