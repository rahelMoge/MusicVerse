/**
 * ═══════════════════════════════════════════════════════════════
 * ARTIST CONTROLLER
 * ═══════════════════════════════════════════════════════════════
 * Handles artist CRUD operations
 * Location: backend/controllers/artistController.js
 * ═══════════════════════════════════════════════════════════════
 */

const Artist = require('../models/Artist');
const Music = require('../models/Music');
const { asyncHandler, ErrorResponse } = require('../middleware/errorHandler');
const { deleteImage, getPublicIdFromUrl } = require('../config/cloudinary');

/**
 * @desc    Get all artists
 * @route   GET /api/artists
 * @access  Public
 */
exports.getArtists = asyncHandler(async (req, res, next) => {
  const { page = 1, limit = 20, search, country, genre, sort = 'popular' } = req.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);

  // Build query
  let query = { isActive: true };

  if (search) {
    query.$text = { $search: search };
  }

  if (country) {
    query.country = country;
  }

  if (genre) {
    query.genres = genre;
  }

  // Build sort
  let sortOption = {};
  switch (sort) {
    case 'popular':
      sortOption = { 'stats.monthlyListeners': -1 };
      break;
    case 'newest':
      sortOption = { createdAt: -1 };
      break;
    case 'name':
      sortOption = { name: 1 };
      break;
    default:
      sortOption = { 'stats.monthlyListeners': -1 };
  }

  const [artists, total] = await Promise.all([
    Artist.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(parseInt(limit))
      .populate('genres', 'name color'),
    Artist.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    data: artists,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages: Math.ceil(total / parseInt(limit)),
    },
  });
});

/**
 * @desc    Get single artist by ID
 * @route   GET /api/artists/:id
 * @access  Public
 */
exports.getArtistById = asyncHandler(async (req, res, next) => {
  const artist = await Artist.findById(req.params.id)
    .populate('genres', 'name color');

  if (!artist) {
    return next(new ErrorResponse('Artist not found', 404));
  }

  res.status(200).json({
    success: true,
    data: artist,
  });
});

/**
 * @desc    Get artist by slug
 * @route   GET /api/artists/slug/:slug
 * @access  Public
 */
exports.getArtistBySlug = asyncHandler(async (req, res, next) => {
  const artist = await Artist.findOne({ slug: req.params.slug })
    .populate('genres', 'name color');

  if (!artist) {
    return next(new ErrorResponse('Artist not found', 404));
  }

  res.status(200).json({
    success: true,
    data: artist,
  });
});

/**
 * @desc    Get artist's music
 * @route   GET /api/artists/:id/music
 * @access  Public
 */
exports.getArtistMusic = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { page = 1, limit = 20 } = req.query;

  // Verify artist exists
  const artist = await Artist.findById(id);
  if (!artist) {
    return next(new ErrorResponse('Artist not found', 404));
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const [music, total] = await Promise.all([
    Music.find({ artist: id, isActive: true })
      .sort({ releaseDate: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('genre', 'name color'),
    Music.countDocuments({ artist: id, isActive: true }),
  ]);

  res.status(200).json({
    success: true,
    data: music,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages: Math.ceil(total / parseInt(limit)),
    },
  });
});

/**
 * @desc    Get top artists
 * @route   GET /api/artists/top
 * @access  Public
 */
exports.getTopArtists = asyncHandler(async (req, res, next) => {
  const limit = parseInt(req.query.limit) || 10;
  const artists = await Artist.getTopArtists(limit);

  res.status(200).json({
    success: true,
    count: artists.length,
    data: artists,
  });
});

/**
 * @desc    Create artist (Admin)
 * @route   POST /api/artists
 * @access  Private/Admin
 */
exports.createArtist = asyncHandler(async (req, res, next) => {
  // Handle image upload
  if (req.file) {
    req.body.image = req.file.path;
  }

  const artist = await Artist.create(req.body);

  await artist.populate('genres', 'name color');

  res.status(201).json({
    success: true,
    message: 'Artist created successfully',
    data: artist,
  });
});

/**
 * @desc    Update artist (Admin)
 * @route   PUT /api/artists/:id
 * @access  Private/Admin
 */
exports.updateArtist = asyncHandler(async (req, res, next) => {
  let artist = await Artist.findById(req.params.id);

  if (!artist) {
    return next(new ErrorResponse('Artist not found', 404));
  }

  // Handle image upload
  if (req.file) {
    if (artist.image) {
      const publicId = getPublicIdFromUrl(artist.image);
      if (publicId) await deleteImage(publicId);
    }
    req.body.image = req.file.path;
  }

  artist = await Artist.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate('genres', 'name color');

  res.status(200).json({
    success: true,
    message: 'Artist updated successfully',
    data: artist,
  });
});

/**
 * @desc    Delete artist (Admin)
 * @route   DELETE /api/artists/:id
 * @access  Private/Admin
 */
exports.deleteArtist = asyncHandler(async (req, res, next) => {
  const artist = await Artist.findById(req.params.id);

  if (!artist) {
    return next(new ErrorResponse('Artist not found', 404));
  }

  // Soft delete
  artist.isActive = false;
  await artist.save();

  res.status(200).json({
    success: true,
    message: 'Artist deleted successfully',
    data: {},
  });
});

/**
 * @desc    Verify/unverify artist (Admin)
 * @route   PUT /api/artists/:id/verify
 * @access  Private/Admin
 */
exports.toggleVerification = asyncHandler(async (req, res, next) => {
  const artist = await Artist.findById(req.params.id);

  if (!artist) {
    return next(new ErrorResponse('Artist not found', 404));
  }

  artist.isVerified = !artist.isVerified;
  await artist.save();

  res.status(200).json({
    success: true,
    message: `Artist ${artist.isVerified ? 'verified' : 'unverified'} successfully`,
    data: artist,
  });
});
