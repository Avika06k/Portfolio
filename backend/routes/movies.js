const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');

// GET all movies
router.get('/', async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching movies', error: error.message });
  }
});

// POST a new movie
router.post('/', async (req, res) => {
  try {
    const { title, genre, releaseYear } = req.body;

    // Validation
    if (!title || !genre || !releaseYear) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const movie = new Movie({
      title,
      genre,
      releaseYear: parseInt(releaseYear)
    });

    const savedMovie = await movie.save();
    res.status(201).json(savedMovie);
  } catch (error) {
    res.status(400).json({ message: 'Error adding movie', error: error.message });
  }
});

// DELETE a movie
router.delete('/:id', async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    res.json({ message: 'Movie deleted successfully', movie });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting movie', error: error.message });
  }
});

module.exports = router;
