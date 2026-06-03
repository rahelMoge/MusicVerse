/**
 * ═══════════════════════════════════════════════════════════════
 * FAVORITE ROUTES
 * ═══════════════════════════════════════════════════════════════
 * User favorites endpoints
 * Location: backend/routes/favoriteRoutes.js
 * ═══════════════════════════════════════════════════════════════
 */

const express = require('express');
const router = express.Router();

const {
  getFavorites,
  addFavorite,
  removeFavorite,
  toggleFavorite,
  checkFavorite,
  getFavoriteIds,
} = require('../controllers/favoriteController');

const { protect } = require('../middleware/auth');
const { mongoIdParam, validate } = require('../middleware/validation');

// All routes require authentication
router.use(protect);

router.get('/', getFavorites);
router.get('/ids', getFavoriteIds);
router.get('/check/:musicId', checkFavorite);
router.post('/:musicId', addFavorite);
router.put('/:musicId/toggle', toggleFavorite);
router.delete('/:musicId', removeFavorite);

module.exports = router;
