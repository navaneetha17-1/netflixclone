import React from 'react';
import './ErrorState.css';

const ErrorState = ({ message = 'Something went wrong. Please try again later.' }) => {
  return (
    <div className="error-state">
      <div className="error-content">
        <h2>⚠️ Oops!</h2>
        <p>{message}</p>
      </div>
    </div>
  );
};

export default ErrorState;
