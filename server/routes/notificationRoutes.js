/**
 * ═══════════════════════════════════════════════════════════════
 * NOTIFICATION ROUTES
 * ═══════════════════════════════════════════════════════════════
 * User notification endpoints
 * Location: backend/routes/notificationRoutes.js
 * ═══════════════════════════════════════════════════════════════
 */

const express = require('express');
const router = express.Router();

const {
  getNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  deleteReadNotifications,
  createNotification,
  createBulkNotifications,
} = require('../controllers/notificationController');

const { protect, adminOnly } = require('../middleware/auth');
const { mongoIdParam, validate } = require('../middleware/validation');

// All routes require authentication
router.use(protect);

router.get('/', getNotifications);
router.get('/unread-count', getUnreadCount);
router.put('/read-all', markAllAsRead);
router.put('/:id/read', mongoIdParam, validate, markAsRead);
router.delete('/read', deleteReadNotifications);
router.delete('/:id', mongoIdParam, validate, deleteNotification);

// Admin routes
router.post('/', adminOnly, createNotification);
router.post('/bulk', adminOnly, createBulkNotifications);

module.exports = router;
