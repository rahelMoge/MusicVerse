/**
 * ═══════════════════════════════════════════════════════════════
 * ARTIST MODEL
 * ═══════════════════════════════════════════════════════════════
 * Music artist/creator schema
 * Location: backend/models/Artist.js
 * ═══════════════════════════════════════════════════════════════
 */

const mongoose = require('mongoose');
const slugify = require('slugify');

const artistSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Artist name is required'],
      trim: true,
      maxlength: [100, 'Artist name cannot exceed 100 characters'],
    },
    slug: {
      type: String,
      unique: true,
    },
    image: {
      type: String,
      default: null,
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
    },
    bio: {
      type: String,
      maxlength: [2000, 'Bio cannot exceed 2000 characters'],
    },
    genres: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Genre',
    }],
    isVerified: {
      type: Boolean,
      default: false,
    },
    socialLinks: {
      instagram: String,
      twitter: String,
      spotify: String,
      youtube: String,
      website: String,
    },
    stats: {
      totalTracks: {
        type: Number,
        default: 0,
      },
      totalViews: {
        type: Number,
        default: 0,
      },
      monthlyListeners: {
        type: Number,
        default: 0,
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes (slug already indexed via unique: true)
artistSchema.index({ name: 'text', country: 'text' });
artistSchema.index({ country: 1 });
artistSchema.index({ isVerified: 1 });
artistSchema.index({ 'stats.monthlyListeners': -1 });

// Virtual for music tracks
artistSchema.virtual('music', {
  ref: 'Music',
  localField: '_id',
  foreignField: 'artist',
});

/**
 * Pre-save middleware: Generate slug from name
 */
artistSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, { lower: true, strict: true }) + '-' + Date.now().toString(36);
  }
  next();
});

/**
 * Method: Update stats from music tracks
 */
artistSchema.methods.updateStats = async function () {
  const Music = mongoose.model('Music');
  
  const stats = await Music.aggregate([
    { $match: { artist: this._id, isActive: true } },
    {
      $group: {
        _id: null,
        totalTracks: { $sum: 1 },
        totalViews: { $sum: '$views' },
      },
    },
  ]);

  if (stats.length > 0) {
    this.stats.totalTracks = stats[0].totalTracks;
    this.stats.totalViews = stats[0].totalViews;
    await this.save();
  }
};

/**
 * Static: Get top artists by views
 */
artistSchema.statics.getTopArtists = async function (limit = 10) {
  return this.find({ isActive: true })
    .sort({ 'stats.monthlyListeners': -1 })
    .limit(limit)
    .populate('genres', 'name color');
};

/**
 * Static: Search artists
 */
artistSchema.statics.searchArtists = async function (query, options = {}) {
  const { limit = 20, page = 1 } = options;
  const skip = (page - 1) * limit;

  return this.find({
    isActive: true,
    $text: { $search: query },
  })
    .sort({ score: { $meta: 'textScore' } })
    .skip(skip)
    .limit(limit)
    .populate('genres', 'name color');
};

const Artist = mongoose.model('Artist', artistSchema);

module.exports = Artist;
