/**
 * ═══════════════════════════════════════════════════════════════
 * MODELS INDEX
 * ═══════════════════════════════════════════════════════════════
 * Central export for all Mongoose models
 * Location: backend/models/index.js
 * ═══════════════════════════════════════════════════════════════
 */

const User = require('./User');
const Genre = require('./Genre');
const Artist = require('./Artist');
const Music = require('./Music');
const Favorite = require('./Favorite');
const Notification = require('./Notification');

module.exports = {
  User,
  Genre,
  Artist,
  Music,
  Favorite,
  Notification,
};
