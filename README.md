# Netflix Landing Page Clone

A production-quality Netflix-style landing page clone built with React and Vite, featuring live movie data from The Movie Database (TMDB) API.

![Netflix Clone](https://img.shields.io/badge/React-18.2.0-blue) ![Vite](https://img.shields.io/badge/Vite-5.0.8-purple) ![License](https://img.shields.io/badge/License-MIT-green)

## 🎬 Features

- **Netflix-Style UI**: Dark theme with smooth animations and transitions
- **Live Movie Data**: Fetches real-time movie data from TMDB API
- **Multiple Categories**: 
  - Trending Now
  - Top Rated
  - Popular Movies
  - Action Movies
  - Comedy Movies
  - Horror Movies
  - Romance Movies
  - Documentaries
- **Hero Banner**: Random featured movie with backdrop image and gradient overlay
- **Movie Modal**: Detailed view with movie information, rating, runtime, and overview
- **Responsive Design**: Fully responsive for mobile, tablet, and desktop
- **Loading States**: Skeleton loaders and spinners for better UX
- **Error Handling**: Friendly error messages for API failures
- **Smooth Scrolling**: Horizontal scrolling rows with hover effects
- **Accessibility**: Keyboard navigation and ARIA labels

## 🛠️ Tech Stack

- **React** 18.2.0 - UI library
- **Vite** 5.0.8 - Build tool and dev server
- **Axios** 1.6.0 - HTTP client for API requests
- **CSS Modules** - Component-scoped styling
- **TMDB API** - Movie database API

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager
- **TMDB API Key** (free account required)

## 🔑 Getting Your TMDB API Key

1. Visit [The Movie Database (TMDB)](https://www.themoviedb.org/)
2. Create a free account or sign in
3. Navigate to **Settings** → **API**
4. Click **Request an API Key**
5. Select **Developer** as the type
6. Fill out the application form (you can use "Personal Use" for the application URL)
7. Copy your API key

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd netflix-tmdb-clone
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your TMDB API key:

```env
VITE_TMDB_API_KEY=your_api_key_here
```

**Important**: Replace `your_api_key_here` with your actual TMDB API key.

### 4. Run the Development Server

```bash
npm run dev
```

The application will start on `http://localhost:5173` (or the next available port).

### 5. Build for Production

```bash
npm run build
```

The production build will be created in the `dist` folder.

### 6. Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
netflix-tmdb-clone/
├── .env.example              # Environment variables template
├── .gitignore                # Git ignore file
├── index.html                # HTML entry point
├── package.json              # Project dependencies and scripts
├── vite.config.js            # Vite configuration
├── README.md                 # Project documentation
│
├── src/
│   ├── api/
│   │   ├── tmdb.js          # Axios instance with TMDB base URL
│   │   └── requests.js      # API endpoint URLs
│   │
│   ├── components/
│   │   ├── Banner.jsx       # Hero banner component
│   │   ├── ErrorState.jsx   # Error display component
│   │   ├── Loader.jsx       # Loading spinner component
│   │   ├── MovieCard.jsx    # Movie poster card component
│   │   ├── MovieModal.jsx   # Movie details modal
│   │   ├── Navbar.jsx       # Navigation bar component
│   │   ├── Row.jsx          # Horizontal movie row component
│   │   ├── Banner.css
│   │   ├── ErrorState.css
│   │   ├── Loader.css
│   │   ├── MovieCard.css
│   │   ├── Modal.css
│   │   ├── Navbar.css
│   │   └── Row.css
│   │
│   ├── pages/
│   │   └── Home.jsx         # Main home page component
│   │
│   ├── styles/
│   │   └── globals.css      # Global styles and resets
│   │
│   ├── utils/
│   │   └── truncate.js      # String truncation utility
│   │
│   ├── App.jsx              # Root App component
│   └── main.jsx             # Application entry point
│
└── dist/                    # Production build output (generated)
```

## 🎨 Key Components

### Banner
- Displays a random featured movie from trending/popular movies
- Includes backdrop image with gradient overlay
- "Play" and "More Info" buttons
- Truncated movie overview

### Row
- Reusable component for displaying movie categories
- Horizontal scrolling with smooth animations
- Hover effects on movie cards
- Loading and error states

### MovieModal
- Opens when clicking a movie poster or "More Info"
- Shows detailed movie information
- Displays backdrop image, rating, release date, runtime, and overview
- Closes on backdrop click or Escape key

### Navbar
- Sticky navigation bar
- Changes background on scroll with blur effect
- Netflix logo and menu items
- Search icon (UI only)

## 🔧 Configuration

### Environment Variables

- `VITE_TMDB_API_KEY`: Your TMDB API key (required)

### API Endpoints Used

- Trending: `/trending/movie/week`
- Top Rated: `/movie/top_rated`
- Popular: `/movie/popular`
- Action: `/discover/movie?with_genres=28`
- Comedy: `/discover/movie?with_genres=35`
- Horror: `/discover/movie?with_genres=27`
- Romance: `/discover/movie?with_genres=10749`
- Documentaries: `/discover/movie?with_genres=99`
- Movie Details: `/movie/{movie_id}`

## 🎯 Usage

1. **Browse Movies**: Scroll through different movie categories
2. **View Details**: Click on any movie poster to see detailed information
3. **Hero Banner**: Click "More Info" on the banner to view featured movie details
4. **Navigation**: Use the navbar to navigate (menu items are UI-only in this version)

## 🐛 Troubleshooting

### API Key Issues
- Ensure your `.env` file is in the root directory
- Verify the API key starts with `VITE_` prefix (required for Vite)
- Restart the dev server after changing `.env` file

### CORS Errors
- TMDB API supports CORS, but if you encounter issues, check your API key validity
- Ensure you're using the correct API endpoint URLs

### Images Not Loading
- Check your internet connection
- Verify TMDB API is accessible
- Some movies may not have poster/backdrop images

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for providing the movie data API
- Netflix for the design inspiration

## 📧 Support

For issues, questions, or contributions, please open an issue on the repository.

---

**Note**: This is a frontend-only clone for educational purposes. No backend, database, or authentication is included.
