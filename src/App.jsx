import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import Login from './pages/Login';
import './styles/globals.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const user = localStorage.getItem('netflix_user');
    if (user) {
      try {
        const userData = JSON.parse(user);
        if (userData.loggedIn) {
          setIsLoggedIn(true);
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('netflix_user');
      }
    }
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('netflix_user');
    setIsLoggedIn(false);
  };

  return (
    <div className="App">
      {isLoggedIn ? (
        <Home onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
