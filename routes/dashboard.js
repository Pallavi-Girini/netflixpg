const express = require('express');
const axios = require('axios');
const path = require('path');
const { isAuthenticated } = require('../middleware/authMiddleware');

const router = express.Router();

// Protect dashboard route
router.get('/', isAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, '../public/dashboard.html'));
});

// Get user info
router.get('/user', isAuthenticated, (req, res) => {
  res.json({
    success: true,
    user: {
      name: req.session.userName,
      email: req.session.userEmail
    }
  });
});

// Fetch movies from TMDB API
router.get('/movies/:category', isAuthenticated, async (req, res) => {
  const { category } = req.params;
  const TMDB_API_KEY = process.env.TMDB_API_KEY;

  if (!TMDB_API_KEY) {
    return res.status(500).json({ success: false, message: 'TMDB API key not configured' });
  }

  const endpoints = {
    trending: `https://api.themoviedb.org/3/trending/movie/week?api_key=${TMDB_API_KEY}`,
    topRated: `https://api.themoviedb.org/3/movie/top_rated?api_key=${TMDB_API_KEY}`,
    popular: `https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}`
  };

  try {
    const response = await axios.get(endpoints[category]);
    res.json({ success: true, movies: response.data.results });
  } catch (error) {
    console.error('TMDB API error:', error.message);
    res.status(500).json({ success: false, message: 'Failed to fetch movies' });
  }
});

module.exports = router;
