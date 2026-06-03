/**
 * ═══════════════════════════════════════════════════════════════
 * MUSIC MODEL
 * ═══════════════════════════════════════════════════════════════
 * Music track/song schema with full metadata
 * Location: backend/models/Music.js
 * ═══════════════════════════════════════════════════════════════
 */

const mongoose = require('mongoose');
const slugify = require('slugify');

const musicSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    slug: {
      type: String,
      unique: true,
    },
    artist: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Artist',
      required: [true, 'Artist is required'],
    },
    featuredArtists: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Artist',
    }],
    genre: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Genre',
      required: [true, 'Genre is required'],
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
    },
    releaseDate: {
      type: Date,
      required: [true, 'Release date is required'],
    },
    duration: {
      type: String, // Format: "3:45"
    },
    thumbnail: {
      type: String,
      default: null,
    },
    youtubeLink: {
      type: String,
    },
    youtubeId: {
      type: String,
    },
    spotifyLink: {
      type: String,
    },
    appleMusicLink: {
      type: String,
    },
    description: {
      type: String,
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    lyrics: {
      type: String,
    },
    // Statistics
    views: {
      type: Number,
      default: 0,
    },
    likes: {
      type: Number,
      default: 0,
    },
    shares: {
      type: Number,
      default: 0,
    },
    // Production Credits
    credits: {
      producer: [String],
      arranger: [String],
      mixingEngineer: String,
      masteringEngineer: String,
      songwriter: [String],
      recordLabel: String,
      studio: String,
    },
    // Production Insights
    productionInsights: {
      bpm: Number,
      key: String,
      instruments: [String],
      techniques: [String],
    },
    // Flags
    isTrending: {
      type: Boolean,
      default: false,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isExplicit: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    // Admin
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes for efficient queries (slug already indexed via unique: true)
musicSchema.index({ title: 'text', description: 'text' });
musicSchema.index({ artist: 1 });
musicSchema.index({ genre: 1 });
musicSchema.index({ country: 1 });
musicSchema.index({ releaseDate: -1 });
musicSchema.index({ views: -1 });
musicSchema.index({ isTrending: 1, views: -1 });
musicSchema.index({ createdAt: -1 });

// Virtual for favorites count
musicSchema.virtual('favoritesCount', {
  ref: 'Favorite',
  localField: '_id',
  foreignField: 'music',
  count: true,
});

/**
 * Pre-save middleware
 */
musicSchema.pre('save', function (next) {
  // Generate slug
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true }) + '-' + Date.now().toString(36);
  }

  // Extract YouTube ID from link
  if (this.isModified('youtubeLink') && this.youtubeLink) {
    const match = this.youtubeLink.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s?]+)/
    );
    this.youtubeId = match ? match[1] : null;
  }

  next();
});

/**
 * Post-save middleware: Update artist stats
 */
musicSchema.post('save', async function () {
  const Artist = mongoose.model('Artist');
  const artist = await Artist.findById(this.artist);
  if (artist) {
    await artist.updateStats();
  }
});

/**
 * Method: Increment view count
 */
musicSchema.methods.incrementViews = async function () {
  this.views += 1;
  await this.save();
};

/**
 * Static: Get trending music
 */
musicSchema.statics.getTrending = async function (limit = 10) {
  return this.find({ isActive: true, isTrending: true })
    .sort({ views: -1 })
    .limit(limit)
    .populate('artist', 'name image country isVerified')
    .populate('genre', 'name color');
};

/**
 * Static: Get latest releases
 */
musicSchema.statics.getLatest = async function (limit = 10) {
  return this.find({ isActive: true })
    .sort({ releaseDate: -1 })
    .limit(limit)
    .populate('artist', 'name image country isVerified')
    .populate('genre', 'name color');
};

/**
 * Static: Search music
 */
musicSchema.statics.searchMusic = async function (query, options = {}) {
  const { limit = 20, page = 1 } = options;
  const skip = (page - 1) * limit;

  return this.find({
    isActive: true,
    $text: { $search: query },
  })
    .sort({ score: { $meta: 'textScore' } })
    .skip(skip)
    .limit(limit)
    .populate('artist', 'name image country isVerified')
    .populate('genre', 'name color');
};

/**
 * Static: Get music by filters
 */
musicSchema.statics.getFiltered = async function (filters = {}, options = {}) {
  const { genre, country, year, sort = 'newest', search } = filters;
  const { limit = 12, page = 1 } = options;
  const skip = (page - 1) * limit;

  // Build query
  const query = { isActive: true };

  if (genre) query.genre = genre;
  if (country) query.country = country;
  if (year) {
    const startDate = new Date(`${year}-01-01`);
    const endDate = new Date(`${year}-12-31`);
    query.releaseDate = { $gte: startDate, $lte: endDate };
  }
  if (search) {
    query.$text = { $search: search };
  }

  // Build sort
  let sortOption = {};
  switch (sort) {
    case 'newest':
      sortOption = { releaseDate: -1 };
      break;
    case 'oldest':
      sortOption = { releaseDate: 1 };
      break;
    case 'popular':
      sortOption = { views: -1 };
      break;
    case 'trending':
      sortOption = { isTrending: -1, views: -1 };
      break;
    default:
      sortOption = { releaseDate: -1 };
  }

  const [music, total] = await Promise.all([
    this.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limit)
      .populate('artist', 'name image country isVerified')
      .populate('genre', 'name color'),
    this.countDocuments(query),
  ]);

  return {
    data: music,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

const Music = mongoose.model('Music', musicSchema);

module.exports = Music;
