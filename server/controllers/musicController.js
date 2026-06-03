/**
 * ═══════════════════════════════════════════════════════════════
 * MUSIC CONTROLLER
 * ═══════════════════════════════════════════════════════════════
 * Handles music CRUD operations and queries
 * Location: backend/controllers/musicController.js
 * ═══════════════════════════════════════════════════════════════
 */

const Music = require('../models/Music');
const Artist = require('../models/Artist');
const { asyncHandler, ErrorResponse } = require('../middleware/errorHandler');
const { deleteImage, getPublicIdFromUrl } = require('../config/cloudinary');

/**
 * @desc    Get all music with filters
 * @route   GET /api/music
 * @access  Public
 */
exports.getMusic = asyncHandler(async (req, res, next) => {
  const { genre, country, year, sort, search, page = 1, limit = 12 } = req.query;

  const result = await Music.getFiltered(
    { genre, country, year, sort, search },
    { page: parseInt(page), limit: parseInt(limit) }
  );

  res.status(200).json({
    success: true,
    ...result,
  });
});

/**
 * @desc    Get single music by ID
 * @route   GET /api/music/:id
 * @access  Public
 */
exports.getMusicById = asyncHandler(async (req, res, next) => {
  const music = await Music.findById(req.params.id)
    .populate('artist', 'name image country isVerified bio socialLinks stats')
    .populate('featuredArtists', 'name image country')
    .populate('genre', 'name color description');

  if (!music) {
    return next(new ErrorResponse('Music not found', 404));
  }

  // Increment views
  await music.incrementViews();

  res.status(200).json({
    success: true,
    data: music,
  });
});

/**
 * @desc    Get trending music
 * @route   GET /api/music/trending
 * @access  Public
 */
exports.getTrending = asyncHandler(async (req, res, next) => {
  const limit = parseInt(req.query.limit) || 10;
  const music = await Music.getTrending(limit);

  res.status(200).json({
    success: true,
    count: music.length,
    data: music,
  });
});

/**
 * @desc    Get latest releases
 * @route   GET /api/music/latest
 * @access  Public
 */
exports.getLatest = asyncHandler(async (req, res, next) => {
  const limit = parseInt(req.query.limit) || 10;
  const music = await Music.getLatest(limit);

  res.status(200).json({
    success: true,
    count: music.length,
    data: music,
  });
});

/**
 * @desc    Search music
 * @route   GET /api/music/search
 * @access  Public
 */
exports.searchMusic = asyncHandler(async (req, res, next) => {
  const { q, page = 1, limit = 20 } = req.query;

  if (!q) {
    return next(new ErrorResponse('Search query is required', 400));
  }

  const music = await Music.searchMusic(q, {
    page: parseInt(page),
    limit: parseInt(limit),
  });

  res.status(200).json({
    success: true,
    count: music.length,
    data: music,
  });
});

/**
 * @desc    Get music by artist
 * @route   GET /api/music/artist/:artistId
 * @access  Public
 */
exports.getMusicByArtist = asyncHandler(async (req, res, next) => {
  const { artistId } = req.params;
  const { page = 1, limit = 20 } = req.query;

  const music = await Music.find({ artist: artistId, isActive: true })
    .sort({ releaseDate: -1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit))
    .populate('genre', 'name color');

  const total = await Music.countDocuments({ artist: artistId, isActive: true });

  res.status(200).json({
    success: true,
    data: music,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages: Math.ceil(total / limit),
    },
  });
});

/**
 * @desc    Create new music (Admin)
 * @route   POST /api/music
 * @access  Private/Admin
 */
exports.createMusic = asyncHandler(async (req, res, next) => {
  // Add user who created
  req.body.addedBy = req.user.id;

  // Handle thumbnail upload
  if (req.file) {
    req.body.thumbnail = req.file.path;
  }

  const music = await Music.create(req.body);

  // Populate for response
  await music.populate([
    { path: 'artist', select: 'name image country' },
    { path: 'genre', select: 'name color' },
  ]);

  res.status(201).json({
    success: true,
    message: 'Music created successfully',
    data: music,
  });
});

/**
 * @desc    Update music (Admin)
 * @route   PUT /api/music/:id
 * @access  Private/Admin
 */
exports.updateMusic = asyncHandler(async (req, res, next) => {
  let music = await Music.findById(req.params.id);

  if (!music) {
    return next(new ErrorResponse('Music not found', 404));
  }

  // Handle thumbnail upload (delete old one)
  if (req.file) {
    if (music.thumbnail) {
      const publicId = getPublicIdFromUrl(music.thumbnail);
      if (publicId) await deleteImage(publicId);
    }
    req.body.thumbnail = req.file.path;
  }

  music = await Music.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate([
    { path: 'artist', select: 'name image country' },
    { path: 'genre', select: 'name color' },
  ]);

  res.status(200).json({
    success: true,
    message: 'Music updated successfully',
    data: music,
  });
});

/**
 * @desc    Delete music (Admin)
 * @route   DELETE /api/music/:id
 * @access  Private/Admin
 */
exports.deleteMusic = asyncHandler(async (req, res, next) => {
  const music = await Music.findById(req.params.id);

  if (!music) {
    return next(new ErrorResponse('Music not found', 404));
  }

  // Soft delete
  music.isActive = false;
  await music.save();

  res.status(200).json({
    success: true,
    message: 'Music deleted successfully',
    data: {},
  });
});

/**
 * @desc    Hard delete music (Admin)
 * @route   DELETE /api/music/:id/permanent
 * @access  Private/Admin
 */
exports.permanentDeleteMusic = asyncHandler(async (req, res, next) => {
  const music = await Music.findById(req.params.id);

  if (!music) {
    return next(new ErrorResponse('Music not found', 404));
  }

  // Delete thumbnail from Cloudinary
  if (music.thumbnail) {
    const publicId = getPublicIdFromUrl(music.thumbnail);
    if (publicId) await deleteImage(publicId);
  }

  await music.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Music permanently deleted',
    data: {},
  });
});

/**
 * @desc    Get music statistics (Admin)
 * @route   GET /api/music/stats
 * @access  Private/Admin
 */
exports.getMusicStats = asyncHandler(async (req, res, next) => {
  const stats = await Music.aggregate([
    {
      $facet: {
        totalStats: [
          {
            $group: {
              _id: null,
              totalTracks: { $sum: 1 },
              totalViews: { $sum: '$views' },
              totalLikes: { $sum: '$likes' },
              avgViews: { $avg: '$views' },
            },
          },
        ],
        byGenre: [
          { $group: { _id: '$genre', count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 10 },
        ],
        byCountry: [
          { $group: { _id: '$country', count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 10 },
        ],
        recentTrend: [
          {
            $match: {
              createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
            },
          },
          {
            $group: {
              _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
              count: { $sum: 1 },
            },
          },
          { $sort: { _id: 1 } },
        ],
      },
    },
  ]);

  res.status(200).json({
    success: true,
    data: stats[0],
  });
});
