/**
 * ═══════════════════════════════════════════════════════════════
 * FAVORITE MODEL
 * ═══════════════════════════════════════════════════════════════
 * User favorites junction table
 * Location: backend/models/Favorite.js
 * ═══════════════════════════════════════════════════════════════
 */

const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    music: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Music',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index to prevent duplicates and efficient queries
favoriteSchema.index({ user: 1, music: 1 }, { unique: true });
favoriteSchema.index({ user: 1, createdAt: -1 });

/**
 * Static: Get user favorites with populated music data
 */
favoriteSchema.statics.getUserFavorites = async function (userId, options = {}) {
  const { limit = 20, page = 1 } = options;
  const skip = (page - 1) * limit;

  const [favorites, total] = await Promise.all([
    this.find({ user: userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate({
        path: 'music',
        populate: [
          { path: 'artist', select: 'name image country isVerified' },
          { path: 'genre', select: 'name color' },
        ],
      }),
    this.countDocuments({ user: userId }),
  ]);

  return {
    data: favorites,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

/**
 * Static: Check if user has favorited a track
 */
favoriteSchema.statics.isFavorited = async function (userId, musicId) {
  const favorite = await this.findOne({ user: userId, music: musicId });
  return !!favorite;
};

/**
 * Static: Toggle favorite
 */
favoriteSchema.statics.toggle = async function (userId, musicId) {
  const existing = await this.findOne({ user: userId, music: musicId });

  if (existing) {
    await this.deleteOne({ _id: existing._id });
    // Decrement likes on music
    await mongoose.model('Music').findByIdAndUpdate(musicId, { $inc: { likes: -1 } });
    return { favorited: false };
  } else {
    await this.create({ user: userId, music: musicId });
    // Increment likes on music
    await mongoose.model('Music').findByIdAndUpdate(musicId, { $inc: { likes: 1 } });
    return { favorited: true };
  }
};

const Favorite = mongoose.model('Favorite', favoriteSchema);

module.exports = Favorite;
