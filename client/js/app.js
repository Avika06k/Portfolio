const API_BASE_URL = 'http://localhost:5000/api/movies';

const movieForm = document.getElementById('movie-form');
const movieList = document.getElementById('movie-list');
const formMessage = document.getElementById('form-message');
const emptyState = document.getElementById('empty-state');

async function fetchMovies() {
  try {
    const response = await fetch(API_BASE_URL);
    const movies = await response.json();
    renderMovies(movies);
  } catch (error) {
    console.error('Failed to fetch movies:', error);
    formMessage.textContent = 'Failed to load movies. Try again later.';
  }
}

function renderMovies(movies) {
  movieList.innerHTML = '';

  if (!movies.length) {
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  movies.forEach((movie) => {
    const listItem = document.createElement('li');
    listItem.className = 'movie-card';
    listItem.innerHTML = `
      <div class="movie-details">
        <span class="movie-title">${movie.title}</span>
        <span class="movie-meta">${movie.genre} · ${movie.year}</span>
      </div>
      <button class="delete-btn" data-id="${movie._id}">Remove</button>
    `;

    const deleteButton = listItem.querySelector('.delete-btn');
    deleteButton.addEventListener('click', () => deleteMovie(movie._id));

    movieList.appendChild(listItem);
  });
}

async function addMovie(event) {
  event.preventDefault();

  const formData = new FormData(movieForm);
  const movieData = {
    title: formData.get('title').trim(),
    genre: formData.get('genre').trim(),
    year: parseInt(formData.get('year'), 10),
  };

  if (!movieData.title || !movieData.genre || !movieData.year) {
    formMessage.textContent = 'Please fill in all fields.';
    return;
  }

  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(movieData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to add movie');
    }

    movieForm.reset();
    formMessage.textContent = 'Movie added to your watchlist!';
    formMessage.style.color = '#10b981';
    fetchMovies();
  } catch (error) {
    console.error('Failed to add movie:', error);
    formMessage.textContent = error.message;
    formMessage.style.color = '#ef4444';
  }
}

async function deleteMovie(id) {
  if (!confirm('Remove this movie from your watchlist?')) {
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to delete movie');
    }

    fetchMovies();
  } catch (error) {
    console.error('Failed to delete movie:', error);
    formMessage.textContent = error.message;
    formMessage.style.color = '#ef4444';
  }
}

movieForm.addEventListener('submit', addMovie);

document.addEventListener('DOMContentLoaded', fetchMovies);
