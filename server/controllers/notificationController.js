/**
 * ═══════════════════════════════════════════════════════════════
 * NOTIFICATION CONTROLLER
 * ═══════════════════════════════════════════════════════════════
 * Handles user notifications
 * Location: backend/controllers/notificationController.js
 * ═══════════════════════════════════════════════════════════════
 */

const Notification = require('../models/Notification');
const { asyncHandler, ErrorResponse } = require('../middleware/errorHandler');

/**
 * @desc    Get user notifications
 * @route   GET /api/notifications
 * @access  Private
 */
exports.getNotifications = asyncHandler(async (req, res, next) => {
  const { page = 1, limit = 20, unreadOnly = false } = req.query;

  const result = await Notification.getUserNotifications(req.user.id, {
    page: parseInt(page),
    limit: parseInt(limit),
    unreadOnly: unreadOnly === 'true',
  });

  res.status(200).json({
    success: true,
    ...result,
  });
});

/**
 * @desc    Get unread notification count
 * @route   GET /api/notifications/unread-count
 * @access  Private
 */
exports.getUnreadCount = asyncHandler(async (req, res, next) => {
  const count = await Notification.countDocuments({
    user: req.user.id,
    isRead: false,
  });

  res.status(200).json({
    success: true,
    data: { unreadCount: count },
  });
});

/**
 * @desc    Mark notification as read
 * @route   PUT /api/notifications/:id/read
 * @access  Private
 */
exports.markAsRead = asyncHandler(async (req, res, next) => {
  const notification = await Notification.markAsRead(req.params.id, req.user.id);

  if (!notification) {
    return next(new ErrorResponse('Notification not found', 404));
  }

  res.status(200).json({
    success: true,
    message: 'Notification marked as read',
    data: notification,
  });
});

/**
 * @desc    Mark all notifications as read
 * @route   PUT /api/notifications/read-all
 * @access  Private
 */
exports.markAllAsRead = asyncHandler(async (req, res, next) => {
  const result = await Notification.markAllAsRead(req.user.id);

  res.status(200).json({
    success: true,
    message: `${result.modifiedCount} notifications marked as read`,
    data: {},
  });
});

/**
 * @desc    Delete notification
 * @route   DELETE /api/notifications/:id
 * @access  Private
 */
exports.deleteNotification = asyncHandler(async (req, res, next) => {
  const notification = await Notification.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id,
  });

  if (!notification) {
    return next(new ErrorResponse('Notification not found', 404));
  }

  res.status(200).json({
    success: true,
    message: 'Notification deleted',
    data: {},
  });
});

/**
 * @desc    Delete all read notifications
 * @route   DELETE /api/notifications/read
 * @access  Private
 */
exports.deleteReadNotifications = asyncHandler(async (req, res, next) => {
  const result = await Notification.deleteMany({
    user: req.user.id,
    isRead: true,
  });

  res.status(200).json({
    success: true,
    message: `${result.deletedCount} notifications deleted`,
    data: {},
  });
});

/**
 * @desc    Create notification (Admin/System)
 * @route   POST /api/notifications
 * @access  Private/Admin
 */
exports.createNotification = asyncHandler(async (req, res, next) => {
  const { userId, type, title, message, link, musicId, artistId } = req.body;

  const notification = await Notification.create({
    user: userId,
    type,
    title,
    message,
    link,
    music: musicId,
    artist: artistId,
  });

  res.status(201).json({
    success: true,
    message: 'Notification created',
    data: notification,
  });
});

/**
 * @desc    Create bulk notifications (Admin/System)
 * @route   POST /api/notifications/bulk
 * @access  Private/Admin
 */
exports.createBulkNotifications = asyncHandler(async (req, res, next) => {
  const { userIds, type, title, message, link, musicId, artistId } = req.body;

  const notifications = userIds.map((userId) => ({
    user: userId,
    type,
    title,
    message,
    link,
    music: musicId,
    artist: artistId,
  }));

  const result = await Notification.insertMany(notifications);

  res.status(201).json({
    success: true,
    message: `${result.length} notifications created`,
    data: {},
  });
});
