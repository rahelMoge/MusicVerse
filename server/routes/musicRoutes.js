/**
 * ═══════════════════════════════════════════════════════════════
 * MUSIC ROUTES
 * ═══════════════════════════════════════════════════════════════
 * Music CRUD and query endpoints
 * Location: backend/routes/musicRoutes.js
 * ═══════════════════════════════════════════════════════════════
 */

const express = require('express');
const router = express.Router();

const {
  getMusic,
  getMusicById,
  getTrending,
  getLatest,
  searchMusic,
  getMusicByArtist,
  createMusic,
  updateMusic,
  deleteMusic,
  permanentDeleteMusic,
  getMusicStats,
} = require('../controllers/musicController');

const { protect, adminOnly } = require('../middleware/auth');
const { uploadThumbnail } = require('../config/cloudinary');
const {
  musicRules,
  mongoIdParam,
  musicFilterRules,
  validate,
} = require('../middleware/validation');

// Public routes
router.get('/', musicFilterRules, validate, getMusic);
router.get('/trending', getTrending);
router.get('/latest', getLatest);
router.get('/search', searchMusic);
router.get('/artist/:artistId', getMusicByArtist);
router.get('/:id', mongoIdParam, validate, getMusicById);

// Admin routes
router.use(protect, adminOnly);

router.post('/', uploadThumbnail.single('thumbnail'), musicRules, validate, createMusic);
router.put('/:id', mongoIdParam, uploadThumbnail.single('thumbnail'), validate, updateMusic);
router.delete('/:id', mongoIdParam, validate, deleteMusic);
router.delete('/:id/permanent', mongoIdParam, validate, permanentDeleteMusic);
router.get('/admin/stats', getMusicStats);

module.exports = router;
