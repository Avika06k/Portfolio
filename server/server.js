const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/movie_watchlist';

app.use(cors());
app.use(express.json());

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    genre: {
      type: String,
      required: true,
      trim: true,
    },
    year: {
      type: Number,
      required: true,
      min: 1888,
    },
  },
  { timestamps: true }
);

const Movie = mongoose.model('Movie', movieSchema);

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  });

app.get('/api/movies', async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.json(movies);
  } catch (error) {
    console.error('Error fetching movies:', error);
    res.status(500).json({ message: 'Failed to fetch movies' });
  }
});

app.post('/api/movies', async (req, res) => {
  try {
    const { title, genre, year } = req.body;
    if (!title || !genre || !year) {
      return res.status(400).json({ message: 'Title, genre, and year are required' });
    }
    const movie = new Movie({ title, genre, year });
    const savedMovie = await movie.save();
    res.status(201).json(savedMovie);
  } catch (error) {
    console.error('Error adding movie:', error);
    res.status(400).json({ message: 'Failed to add movie', error: error.message });
  }
});

app.delete('/api/movies/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedMovie = await Movie.findByIdAndDelete(id);
    if (!deletedMovie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json({ message: 'Movie deleted successfully' });
  } catch (error) {
    console.error('Error deleting movie:', error);
    res.status(500).json({ message: 'Failed to delete movie' });
  }
});

app.get('/', (req, res) => {
  res.send('Movie Watchlist API is running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
