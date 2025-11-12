const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/movie-watchlist';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB successfully!');
    console.log(`📊 Database: ${mongoose.connection.name}`);
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error.message);
    console.log('\n⚠️  Please ensure MongoDB is running or set MONGODB_URI in .env file');
    console.log('   For MongoDB Atlas: MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/movie-watchlist');
    console.log('   For local MongoDB: MONGODB_URI=mongodb://localhost:27017/movie-watchlist\n');
  });

// Routes
app.use('/api/movies', require('./routes/movies'));

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Movie Watchlist API',
    endpoints: {
      'GET /api/movies': 'Get all movies',
      'POST /api/movies': 'Add a new movie',
      'DELETE /api/movies/:id': 'Delete a movie'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints available at http://localhost:${PORT}/api/movies`);
});
