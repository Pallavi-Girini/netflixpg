// Dashboard JavaScript
const IMG_BASE_URL = 'https://image.tmdb.org/t/p/original';

// Fetch user info
async function loadUserInfo() {
  try {
    const response = await fetch('/dashboard/user');
    const data = await response.json();
    if (data.success) {
      document.getElementById('userName').textContent = data.user.name;
    }
  } catch (error) {
    console.error('Error loading user info:', error);
  }
}

// Fetch movies by category
async function fetchMovies(category, rowId) {
  try {
    const response = await fetch(`/dashboard/movies/${category}`);
    const data = await response.json();
    
    if (data.success) {
      displayMovies(data.movies, rowId);
      
      // Set first movie as hero banner
      if (category === 'trending' && data.movies.length > 0) {
        setHeroBanner(data.movies[0]);
      }
    }
  } catch (error) {
    console.error(`Error fetching ${category} movies:`, error);
  }
}

// Display movies in row
function displayMovies(movies, rowId) {
  const row = document.getElementById(rowId);
  row.innerHTML = '';
  
  movies.forEach(movie => {
    if (movie.poster_path) {
      const img = document.createElement('img');
      img.src = IMG_BASE_URL + movie.poster_path;
      img.alt = movie.title;
      img.className = 'movie-poster';
      img.addEventListener('click', () => showMovieModal(movie));
      row.appendChild(img);
    }
  });
}

// Set hero banner
function setHeroBanner(movie) {
  const hero = document.getElementById('heroBanner');
  const title = document.getElementById('heroTitle');
  const overview = document.getElementById('heroOverview');
  
  if (movie.backdrop_path) {
    hero.style.backgroundImage = `url(${IMG_BASE_URL}${movie.backdrop_path})`;
  }
  title.textContent = movie.title;
  overview.textContent = movie.overview;
}

// Show movie modal
function showMovieModal(movie) {
  const modal = document.getElementById('movieModal');
  const modalBody = document.getElementById('modalBody');
  
  modalBody.innerHTML = `
    <h2>${movie.title}</h2>
    <p><strong>Release Date:</strong> ${movie.release_date}</p>
    <p><strong>Rating:</strong> ${movie.vote_average}/10</p>
    <p><strong>Overview:</strong> ${movie.overview}</p>
  `;
  
  modal.style.display = 'block';
}

// Close modal
document.querySelector('.close').addEventListener('click', () => {
  document.getElementById('movieModal').style.display = 'none';
});

window.addEventListener('click', (e) => {
  const modal = document.getElementById('movieModal');
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

// Logout
document.getElementById('logoutBtn').addEventListener('click', async () => {
  try {
    const response = await fetch('/auth/logout', { method: 'POST' });
    const data = await response.json();
    if (data.success) {
      window.location.href = '/login.html';
    }
  } catch (error) {
    console.error('Logout error:', error);
  }
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Initialize dashboard
loadUserInfo();
fetchMovies('trending', 'trendingRow');
fetchMovies('topRated', 'topRatedRow');
fetchMovies('popular', 'popularRow');
