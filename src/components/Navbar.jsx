import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = ({ onLogout }) => {
  const [showBackground, setShowBackground] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowBackground(true);
      } else {
        setShowBackground(false);
      }
    };

    const handleClickOutside = (event) => {
      if (showDropdown && !event.target.closest('.navbar__profile')) {
        setShowDropdown(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('click', handleClickOutside);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [showDropdown]);

  return (
    <nav className={`navbar ${showBackground ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__contents">
        <div className="navbar__logo">
          <svg
            width="111"
            height="30"
            viewBox="0 0 111 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M105.062 14.28L111 10.403v14.394h-5.938V14.28zm-8.5 0L102.5 10.403v14.394H96.562V14.28zm-8.5 0L94 10.403v14.394H88.062V14.28zM66.5 10.403c-1.75 0-3.5.875-4.375 2.625l-3.5-2.625c-1.75-1.312-3.937-1.75-6.125-1.75-2.625 0-5.25.875-7.438 2.625L38.5 7.153c-1.75-1.312-3.937-1.75-6.125-1.75-2.625 0-5.25.875-7.438 2.625L17.5 7.153c-1.75-1.312-3.937-1.75-6.125-1.75-2.625 0-5.25.875-7.438 2.625L0 7.153v22.247h5.938V14.28c0-1.75 1.312-3.062 3.062-3.062s3.062 1.312 3.062 3.062v18.32h5.938V14.28c0-1.75 1.312-3.062 3.062-3.062s3.062 1.312 3.062 3.062v18.32h5.938V14.28c0-1.75 1.312-3.062 3.062-3.062s3.062 1.312 3.062 3.062v18.32h5.938V14.28c0-1.75 1.312-3.062 3.062-3.062s3.062 1.312 3.062 3.062v18.32h5.938V14.28c0-1.75 1.312-3.062 3.062-3.062s3.062 1.312 3.062 3.062v18.32h5.938V10.403h-5.938z"
              fill="#e50914"
            />
          </svg>
        </div>
        <div className="navbar__menu">
          <span className="navbar__menu-item">Home</span>
          <span className="navbar__menu-item">TV Shows</span>
          <span className="navbar__menu-item">Movies</span>
          <span className="navbar__menu-item">New & Popular</span>
          <span className="navbar__menu-item">My List</span>
        </div>
        <div className="navbar__actions">
          <svg
            className="navbar__search-icon"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15zm0-2a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11z"
              fill="currentColor"
            />
            <path
              d="m15.5 15.5 4 4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <div className="navbar__profile">
            <div
              className="navbar__avatar"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
                  fill="currentColor"
                />
              </svg>
            </div>
            {showDropdown && (
              <div className="navbar__dropdown">
                <button className="navbar__dropdown-item" onClick={onLogout}>
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
