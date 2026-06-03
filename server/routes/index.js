/**
 * ═══════════════════════════════════════════════════════════════
 * ROUTES INDEX
 * ═══════════════════════════════════════════════════════════════
 * Aggregates all API routes
 * Location: backend/routes/index.js
 * ═══════════════════════════════════════════════════════════════
 */

// Import all route modules
const authRoutes = require('./authRoutes');
const musicRoutes = require('./musicRoutes');
const artistRoutes = require('./artistRoutes');
const genreRoutes = require('./genreRoutes');
const favoriteRoutes = require('./favoriteRoutes');
const notificationRoutes = require('./notificationRoutes');
const analyticsRoutes = require('./analyticsRoutes');

// Export all routes as named exports
module.exports = {
  authRoutes,
  musicRoutes,
  artistRoutes,
  genreRoutes,
  favoriteRoutes,
  notificationRoutes,
  analyticsRoutes,
};
