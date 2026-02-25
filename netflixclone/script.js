const API_KEY = "189af1ab33dbb8e453f03530f591f343";

const base_url = "https://api.themoviedb.org/3";
const image_url = "https://image.tmdb.org/t/p/original";

fetch(`${base_url}/movie/popular?api_key=${API_KEY}`)
.then(response => response.json())
.then(data => {

    const movies = data.results;

    // Banner
    const randomMovie = movies[Math.floor(Math.random()*movies.length)];

    document.getElementById("banner").style.backgroundImage =
        `url(${image_url}${randomMovie.backdrop_path})`;

    document.getElementById("banner-title").innerText =
        randomMovie.title;

    document.getElementById("banner-description").innerText =
        randomMovie.overview;

    // Movie row
    const row = document.getElementById("movie-row");

    movies.forEach(movie => {

        const img = document.createElement("img");

        img.src = image_url + movie.poster_path;

        row.appendChild(img);

    });

});