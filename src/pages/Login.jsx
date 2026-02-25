import React, { useState } from 'react';
import './Login.css';

const Login = ({ onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Get all registered users from localStorage
  const getUsers = () => {
    const users = localStorage.getItem('netflix_users');
    return users ? JSON.parse(users) : {};
  };

  // Save users to localStorage
  const saveUsers = (users) => {
    localStorage.setItem('netflix_users', JSON.stringify(users));
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (password.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      const users = getUsers();
      
      // Check if email already exists
      if (users[email]) {
        setError('An account with this email already exists');
        setIsLoading(false);
        return;
      }

      // Create new user
      users[email] = {
        email: email,
        password: password, // In a real app, this would be hashed
        createdAt: Date.now()
      };
      saveUsers(users);

      // Auto-login after signup
      localStorage.setItem('netflix_user', JSON.stringify({
        email: email,
        loggedIn: true,
        timestamp: Date.now()
      }));

      setIsLoading(false);
      onLogin();
    }, 1000);
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');

    // Basic validation
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      const users = getUsers();
      
      // Check if user exists
      if (!users[email]) {
        setError('No account found with this email');
        setIsLoading(false);
        return;
      }

      // Check password
      if (users[email].password !== password) {
        setError('Incorrect password');
        setIsLoading(false);
        return;
      }

      // Login successful
      localStorage.setItem('netflix_user', JSON.stringify({
        email: email,
        loggedIn: true,
        timestamp: Date.now()
      }));

      setIsLoading(false);
      onLogin();
    }, 1000);
  };

  const handleSubmit = (e) => {
    if (isSignUp) {
      handleSignUp(e);
    } else {
      handleSignIn(e);
    }
  };

  return (
    <div className="login">
      <div className="login__background">
        <div className="login__gradient" />
      </div>

      <nav className="login__navbar">
        <div className="login__logo">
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
      </nav>

      <div className="login__body">
        <div className="login__content">
          <h1>{isSignUp ? 'Sign Up' : 'Sign In'}</h1>
          <form onSubmit={handleSubmit} className="login__form">
            <div className="login__input-group">
              <input
                type="email"
                placeholder="Email or phone number"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="login__input"
                required
              />
            </div>
            <div className="login__input-group">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="login__input"
                required
              />
            </div>
            {isSignUp && (
              <div className="login__input-group">
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="login__input"
                  required
                />
              </div>
            )}

            {error && <div className="login__error">{error}</div>}

            <button
              type="submit"
              className="login__button"
              disabled={isLoading}
            >
              {isLoading 
                ? (isSignUp ? 'Signing Up...' : 'Signing In...') 
                : (isSignUp ? 'Sign Up' : 'Sign In')
              }
            </button>
          </form>

          {!isSignUp && (
            <div className="login__help">
              <div className="login__remember">
                <input type="checkbox" id="remember" />
                <label htmlFor="remember">Remember me</label>
              </div>
              <a href="#" className="login__link">Need help?</a>
            </div>
          )}

          <div className="login__footer">
            <p className="login__new">
              {isSignUp ? (
                <>
                  Already have an account?{' '}
                  <span 
                    className="login__signup-link" 
                    onClick={() => {
                      setIsSignUp(false);
                      setError('');
                      setEmail('');
                      setPassword('');
                      setConfirmPassword('');
                    }}
                  >
                    Sign in now
                  </span>.
                </>
              ) : (
                <>
                  New to Netflix?{' '}
                  <span 
                    className="login__signup-link" 
                    onClick={() => {
                      setIsSignUp(true);
                      setError('');
                      setEmail('');
                      setPassword('');
                      setConfirmPassword('');
                    }}
                  >
                    Sign up now
                  </span>.
                </>
              )}
            </p>
            <p className="login__captcha">
              This page is protected by Google reCAPTCHA to ensure you're not a bot.{' '}
              <a href="#" className="login__link">Learn more</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
