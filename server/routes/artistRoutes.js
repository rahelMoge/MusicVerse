/**
 * ═══════════════════════════════════════════════════════════════
 * ARTIST ROUTES
 * ═══════════════════════════════════════════════════════════════
 * Artist CRUD endpoints
 * Location: backend/routes/artistRoutes.js
 * ═══════════════════════════════════════════════════════════════
 */

const express = require('express');
const router = express.Router();

const {
  getArtists,
  getArtistById,
  getArtistBySlug,
  getArtistMusic,
  getTopArtists,
  createArtist,
  updateArtist,
  deleteArtist,
  toggleVerification,
} = require('../controllers/artistController');

const { protect, adminOnly } = require('../middleware/auth');
const { uploadArtistImage } = require('../config/cloudinary');
const { artistRules, mongoIdParam, validate } = require('../middleware/validation');

// Public routes
router.get('/', getArtists);
router.get('/top', getTopArtists);
router.get('/slug/:slug', getArtistBySlug);
router.get('/:id', mongoIdParam, validate, getArtistById);
router.get('/:id/music', mongoIdParam, validate, getArtistMusic);

// Admin routes
router.use(protect, adminOnly);

router.post('/', uploadArtistImage.single('image'), artistRules, validate, createArtist);
router.put('/:id', mongoIdParam, uploadArtistImage.single('image'), validate, updateArtist);
router.put('/:id/verify', mongoIdParam, validate, toggleVerification);
router.delete('/:id', mongoIdParam, validate, deleteArtist);

module.exports = router;
