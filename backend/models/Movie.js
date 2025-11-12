const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Movie title is required'],
    trim: true
  },
  genre: {
    type: String,
    required: [true, 'Genre is required'],
    trim: true
  },
  releaseYear: {
    type: Number,
    required: [true, 'Release year is required'],
    min: [1800, 'Release year must be after 1800'],
    max: [new Date().getFullYear() + 5, 'Release year cannot be too far in the future']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Movie', movieSchema);
