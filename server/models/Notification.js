/**
 * ═══════════════════════════════════════════════════════════════
 * NOTIFICATION MODEL
 * ═══════════════════════════════════════════════════════════════
 * User notifications schema
 * Location: backend/models/Notification.js
 * ═══════════════════════════════════════════════════════════════
 */

const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['new_release', 'artist_update', 'trending_alert', 'system', 'favorite'],
      required: true,
    },
    title: {
      type: String,
      required: true,
      maxlength: 100,
    },
    message: {
      type: String,
      required: true,
      maxlength: 500,
    },
    link: {
      type: String,
    },
    music: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Music',
    },
    artist: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Artist',
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    readAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for efficient queries
notificationSchema.index({ user: 1, createdAt: -1 });
notificationSchema.index({ user: 1, isRead: 1 });

/**
 * Static: Get user notifications with pagination
 */
notificationSchema.statics.getUserNotifications = async function (userId, options = {}) {
  const { limit = 20, page = 1, unreadOnly = false } = options;
  const skip = (page - 1) * limit;

  const query = { user: userId };
  if (unreadOnly) {
    query.isRead = false;
  }

  const [notifications, total, unreadCount] = await Promise.all([
    this.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('music', 'title thumbnail')
      .populate('artist', 'name image'),
    this.countDocuments(query),
    this.countDocuments({ user: userId, isRead: false }),
  ]);

  return {
    data: notifications,
    unreadCount,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

/**
 * Static: Mark notification as read
 */
notificationSchema.statics.markAsRead = async function (notificationId, userId) {
  return this.findOneAndUpdate(
    { _id: notificationId, user: userId },
    { isRead: true, readAt: new Date() },
    { new: true }
  );
};

/**
 * Static: Mark all notifications as read
 */
notificationSchema.statics.markAllAsRead = async function (userId) {
  return this.updateMany(
    { user: userId, isRead: false },
    { isRead: true, readAt: new Date() }
  );
};

/**
 * Static: Create notification for new music release
 */
notificationSchema.statics.createNewReleaseNotification = async function (music, userIds) {
  const notifications = userIds.map((userId) => ({
    user: userId,
    type: 'new_release',
    title: 'New Release',
    message: `${music.artist.name} just dropped "${music.title}"`,
    link: `/music/${music._id}`,
    music: music._id,
    artist: music.artist._id,
  }));

  return this.insertMany(notifications);
};

/**
 * Static: Delete old read notifications (cleanup job)
 */
notificationSchema.statics.cleanupOld = async function (daysOld = 30) {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - daysOld);

  return this.deleteMany({
    isRead: true,
    readAt: { $lt: cutoffDate },
  });
};

const Notification = mongoose.model('Notification', notificationSchema);

module.exports = Notification;
