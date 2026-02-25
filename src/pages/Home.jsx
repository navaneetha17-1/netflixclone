import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import Row from '../components/Row';
import MovieModal from '../components/MovieModal';
import { requests } from '../api/requests';

const Home = ({ onLogout }) => {
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleSelectMovie = (movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  return (
    <div className="home">
      <Navbar onLogout={onLogout} />
      <Banner onSelectMovie={handleSelectMovie} />
      <div className="home__rows">
        <Row
          title="Trending Now"
          fetchUrl={requests.fetchTrending}
          onSelectMovie={handleSelectMovie}
        />
        <Row
          title="Top Rated"
          fetchUrl={requests.fetchTopRated}
          onSelectMovie={handleSelectMovie}
        />
        <Row
          title="Popular"
          fetchUrl={requests.fetchPopular}
          onSelectMovie={handleSelectMovie}
        />
        <Row
          title="Action Movies"
          fetchUrl={requests.fetchActionMovies}
          onSelectMovie={handleSelectMovie}
        />
        <Row
          title="Comedy Movies"
          fetchUrl={requests.fetchComedyMovies}
          onSelectMovie={handleSelectMovie}
        />
        <Row
          title="Horror Movies"
          fetchUrl={requests.fetchHorrorMovies}
          onSelectMovie={handleSelectMovie}
        />
        <Row
          title="Romance Movies"
          fetchUrl={requests.fetchRomanceMovies}
          onSelectMovie={handleSelectMovie}
        />
        <Row
          title="Documentaries"
          fetchUrl={requests.fetchDocumentaries}
          onSelectMovie={handleSelectMovie}
        />
      </div>
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default Home;
