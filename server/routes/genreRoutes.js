/**
 * ═══════════════════════════════════════════════════════════════
 * GENRE ROUTES
 * ═══════════════════════════════════════════════════════════════
 * Genre CRUD endpoints
 * Location: backend/routes/genreRoutes.js
 * ═══════════════════════════════════════════════════════════════
 */

const express = require('express');
const router = express.Router();

const {
  getGenres,
  getGenreById,
  getGenreBySlug,
  getGenreMusic,
  createGenre,
  updateGenre,
  deleteGenre,
} = require('../controllers/genreController');

const { protect, adminOnly } = require('../middleware/auth');
const { genreRules, mongoIdParam, validate } = require('../middleware/validation');

// Public routes
router.get('/', getGenres);
router.get('/slug/:slug', getGenreBySlug);
router.get('/:id', mongoIdParam, validate, getGenreById);
router.get('/:id/music', mongoIdParam, validate, getGenreMusic);

// Admin routes
router.use(protect, adminOnly);

router.post('/', genreRules, validate, createGenre);
router.put('/:id', mongoIdParam, validate, updateGenre);
router.delete('/:id', mongoIdParam, validate, deleteGenre);

module.exports = router;
