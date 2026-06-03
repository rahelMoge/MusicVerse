/**
 * ═══════════════════════════════════════════════════════════════
 * GENRE MODEL
 * ═══════════════════════════════════════════════════════════════
 * Music genre/category schema
 * Location: backend/models/Genre.js
 * ═══════════════════════════════════════════════════════════════
 */

const mongoose = require('mongoose');
const slugify = require('slugify');

const genreSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Genre name is required'],
      unique: true,
      trim: true,
      maxlength: [50, 'Genre name cannot exceed 50 characters'],
    },
    slug: {
      type: String,
      unique: true,
    },
    color: {
      type: String,
      required: [true, 'Genre color is required'],
      match: [/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, 'Please provide a valid hex color'],
      default: '#8B5CF6',
    },
    icon: {
      type: String,
      default: '🎵',
    },
    description: {
      type: String,
      maxlength: [500, 'Description cannot exceed 500 characters'],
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

// Indexes: name & slug already indexed via unique: true

// Virtual for track count
genreSchema.virtual('trackCount', {
  ref: 'Music',
  localField: '_id',
  foreignField: 'genre',
  count: true,
});

/**
 * Pre-save middleware: Generate slug from name
 */
genreSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

/**
 * Static: Get genres with track counts
 */
genreSchema.statics.getWithCounts = async function () {
  return this.aggregate([
    { $match: { isActive: true } },
    {
      $lookup: {
        from: 'musics',
        localField: '_id',
        foreignField: 'genre',
        as: 'tracks',
      },
    },
    {
      $project: {
        name: 1,
        slug: 1,
        color: 1,
        icon: 1,
        description: 1,
        trackCount: { $size: '$tracks' },
      },
    },
    { $sort: { trackCount: -1 } },
  ]);
};

const Genre = mongoose.model('Genre', genreSchema);

module.exports = Genre;
