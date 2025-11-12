// API Configuration
const API_URL = 'http://localhost:5000/api/movies';

// DOM Elements
const movieForm = document.getElementById('movieForm');
const moviesList = document.getElementById('moviesList');
const loadingMessage = document.getElementById('loadingMessage');
const errorMessage = document.getElementById('errorMessage');
const emptyMessage = document.getElementById('emptyMessage');
const movieCount = document.getElementById('movieCount');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadMovies();
    movieForm.addEventListener('submit', handleAddMovie);
});

// Fetch and display all movies
async function loadMovies() {
    try {
        showLoading();
        hideError();

        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error('Failed to fetch movies');
        }

        const movies = await response.json();
        displayMovies(movies);
        updateMovieCount(movies.length);
        
    } catch (error) {
        console.error('Error loading movies:', error);
        showError();
        hideLoading();
    }
}

// Display movies in the UI
function displayMovies(movies) {
    hideLoading();
    
    if (movies.length === 0) {
        moviesList.innerHTML = '';
        emptyMessage.style.display = 'block';
        return;
    }

    emptyMessage.style.display = 'none';
    
    moviesList.innerHTML = movies.map(movie => `
        <div class="movie-card" data-id="${movie._id}">
            <h3>${escapeHtml(movie.title)}</h3>
            <div class="movie-info">
                <span class="info-badge">🎭 ${escapeHtml(movie.genre)}</span>
                <span class="info-badge">📅 ${movie.releaseYear}</span>
            </div>
            <div class="movie-actions">
                <button class="btn btn-delete" onclick="deleteMovie('${movie._id}')">
                    🗑️ Delete
                </button>
            </div>
        </div>
    `).join('');
}

// Handle form submission to add a new movie
async function handleAddMovie(e) {
    e.preventDefault();

    const formData = new FormData(movieForm);
    const movieData = {
        title: formData.get('title').trim(),
        genre: formData.get('genre').trim(),
        releaseYear: parseInt(formData.get('releaseYear'))
    };

    // Validate data
    if (!movieData.title || !movieData.genre || !movieData.releaseYear) {
        alert('Please fill in all fields');
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(movieData)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to add movie');
        }

        const newMovie = await response.json();
        
        // Reset form
        movieForm.reset();
        
        // Reload movies
        await loadMovies();
        
        // Show success message
        showSuccessMessage('Movie added successfully! 🎉');
        
    } catch (error) {
        console.error('Error adding movie:', error);
        alert('Error adding movie: ' + error.message);
    }
}

// Delete a movie
async function deleteMovie(id) {
    if (!confirm('Are you sure you want to delete this movie?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to delete movie');
        }

        // Reload movies
        await loadMovies();
        
        // Show success message
        showSuccessMessage('Movie deleted successfully! ✅');
        
    } catch (error) {
        console.error('Error deleting movie:', error);
        alert('Error deleting movie: ' + error.message);
    }
}

// Update movie count display
function updateMovieCount(count) {
    movieCount.textContent = `${count} ${count === 1 ? 'movie' : 'movies'}`;
}

// Show loading message
function showLoading() {
    loadingMessage.style.display = 'block';
    moviesList.innerHTML = '';
    emptyMessage.style.display = 'none';
}

// Hide loading message
function hideLoading() {
    loadingMessage.style.display = 'none';
}

// Show error message
function showError() {
    errorMessage.style.display = 'block';
    emptyMessage.style.display = 'none';
}

// Hide error message
function hideError() {
    errorMessage.style.display = 'none';
}

// Show success message
function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        animation: slideInRight 0.5s ease-out;
        font-weight: 600;
    `;

    document.body.appendChild(successDiv);

    setTimeout(() => {
        successDiv.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => successDiv.remove(), 500);
    }, 3000);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add animations for success message
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
