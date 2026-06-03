/**
 * ═══════════════════════════════════════════════════════════════
 * ANALYTICS ROUTES
 * ═══════════════════════════════════════════════════════════════
 * Analytics and statistics endpoints
 * Location: backend/routes/analyticsRoutes.js
 * ═══════════════════════════════════════════════════════════════
 */

const express = require('express');
const router = express.Router();

// Require analytics controller lazily inside handlers to avoid module load order issues
// We'll call the exported functions at request time.
// const analyticsController = require('../controllers/analyticsController');

const { protect, adminOnly } = require('../middleware/auth');
const { mongoIdParam, validate } = require('../middleware/validation');

// Public routes
router.get('/platform', (req, res, next) => require('../controllers/analyticsController').getPlatformAnalytics(req, res, next));
router.get('/music/:id', mongoIdParam, validate, (req, res, next) => require('../controllers/analyticsController').getMusicAnalytics(req, res, next));
router.get('/genre/:id', mongoIdParam, validate, (req, res, next) => require('../controllers/analyticsController').getGenreAnalytics(req, res, next));
router.get('/production/:genreName', (req, res, next) => require('../controllers/analyticsController').getProductionInsights(req, res, next));

// Admin routes
router.get('/admin', protect, adminOnly, (req, res, next) => require('../controllers/analyticsController').getAdminStats(req, res, next));

module.exports = router;
