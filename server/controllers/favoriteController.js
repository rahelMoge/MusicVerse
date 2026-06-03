/**
 * ═══════════════════════════════════════════════════════════════
 * FAVORITE CONTROLLER
 * ═══════════════════════════════════════════════════════════════
 * Handles user favorites management
 * Location: backend/controllers/favoriteController.js
 * ═══════════════════════════════════════════════════════════════
 */

const Favorite = require('../models/Favorite');
const Music = require('../models/Music');
const { asyncHandler, ErrorResponse } = require('../middleware/errorHandler');

/**
 * @desc    Get user's favorites
 * @route   GET /api/favorites
 * @access  Private
 */
exports.getFavorites = asyncHandler(async (req, res, next) => {
  const { page = 1, limit = 20 } = req.query;

  const result = await Favorite.getUserFavorites(req.user.id, {
    page: parseInt(page),
    limit: parseInt(limit),
  });

  res.status(200).json({
    success: true,
    ...result,
  });
});

/**
 * @desc    Add to favorites
 * @route   POST /api/favorites/:musicId
 * @access  Private
 */
exports.addFavorite = asyncHandler(async (req, res, next) => {
  const { musicId } = req.params;

  // Check if music exists
  const music = await Music.findById(musicId);
  if (!music) {
    return next(new ErrorResponse('Music not found', 404));
  }

  // Check if already favorited
  const existing = await Favorite.findOne({
    user: req.user.id,
    music: musicId,
  });

  if (existing) {
    return next(new ErrorResponse('Already in favorites', 400));
  }

  // Create favorite
  await Favorite.create({
    user: req.user.id,
    music: musicId,
  });

  // Increment likes count
  music.likes += 1;
  await music.save();

  res.status(201).json({
    success: true,
    message: 'Added to favorites',
    data: { musicId },
  });
});

/**
 * @desc    Remove from favorites
 * @route   DELETE /api/favorites/:musicId
 * @access  Private
 */
exports.removeFavorite = asyncHandler(async (req, res, next) => {
  const { musicId } = req.params;

  const favorite = await Favorite.findOneAndDelete({
    user: req.user.id,
    music: musicId,
  });

  if (!favorite) {
    return next(new ErrorResponse('Not in favorites', 404));
  }

  // Decrement likes count
  await Music.findByIdAndUpdate(musicId, { $inc: { likes: -1 } });

  res.status(200).json({
    success: true,
    message: 'Removed from favorites',
    data: {},
  });
});

/**
 * @desc    Toggle favorite
 * @route   PUT /api/favorites/:musicId/toggle
 * @access  Private
 */
exports.toggleFavorite = asyncHandler(async (req, res, next) => {
  const { musicId } = req.params;

  // Check if music exists
  const music = await Music.findById(musicId);
  if (!music) {
    return next(new ErrorResponse('Music not found', 404));
  }

  const result = await Favorite.toggle(req.user.id, musicId);

  res.status(200).json({
    success: true,
    message: result.favorited ? 'Added to favorites' : 'Removed from favorites',
    data: result,
  });
});

/**
 * @desc    Check if music is favorited
 * @route   GET /api/favorites/check/:musicId
 * @access  Private
 */
exports.checkFavorite = asyncHandler(async (req, res, next) => {
  const { musicId } = req.params;

  const isFavorited = await Favorite.isFavorited(req.user.id, musicId);

  res.status(200).json({
    success: true,
    data: { isFavorited },
  });
});

/**
 * @desc    Get favorite IDs (for bulk check)
 * @route   GET /api/favorites/ids
 * @access  Private
 */
exports.getFavoriteIds = asyncHandler(async (req, res, next) => {
  const favorites = await Favorite.find({ user: req.user.id }).select('music');
  const ids = favorites.map((f) => f.music.toString());

  res.status(200).json({
    success: true,
    data: ids,
  });
});
