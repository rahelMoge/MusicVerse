/**
 * ═══════════════════════════════════════════════════════════════
 * GENRE CONTROLLER
 * ═══════════════════════════════════════════════════════════════
 * Handles genre CRUD operations
 * Location: backend/controllers/genreController.js
 * ═══════════════════════════════════════════════════════════════
 */

const Genre = require('../models/Genre');
const Music = require('../models/Music');
const { asyncHandler, ErrorResponse } = require('../middleware/errorHandler');

/**
 * @desc    Get all genres
 * @route   GET /api/genres
 * @access  Public
 */
exports.getGenres = asyncHandler(async (req, res, next) => {
  const genres = await Genre.getWithCounts();

  res.status(200).json({
    success: true,
    count: genres.length,
    data: genres,
  });
});

/**
 * @desc    Get single genre by ID
 * @route   GET /api/genres/:id
 * @access  Public
 */
exports.getGenreById = asyncHandler(async (req, res, next) => {
  const genre = await Genre.findById(req.params.id);

  if (!genre) {
    return next(new ErrorResponse('Genre not found', 404));
  }

  // Get track count
  const trackCount = await Music.countDocuments({ genre: genre._id, isActive: true });

  res.status(200).json({
    success: true,
    data: {
      ...genre.toObject(),
      trackCount,
    },
  });
});

/**
 * @desc    Get genre by slug
 * @route   GET /api/genres/slug/:slug
 * @access  Public
 */
exports.getGenreBySlug = asyncHandler(async (req, res, next) => {
  const genre = await Genre.findOne({ slug: req.params.slug });

  if (!genre) {
    return next(new ErrorResponse('Genre not found', 404));
  }

  const trackCount = await Music.countDocuments({ genre: genre._id, isActive: true });

  res.status(200).json({
    success: true,
    data: {
      ...genre.toObject(),
      trackCount,
    },
  });
});

/**
 * @desc    Get music by genre
 * @route   GET /api/genres/:id/music
 * @access  Public
 */
exports.getGenreMusic = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { page = 1, limit = 20, sort = 'newest' } = req.query;

  // Verify genre exists
  const genre = await Genre.findById(id);
  if (!genre) {
    return next(new ErrorResponse('Genre not found', 404));
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);

  let sortOption = {};
  switch (sort) {
    case 'newest':
      sortOption = { releaseDate: -1 };
      break;
    case 'popular':
      sortOption = { views: -1 };
      break;
    case 'oldest':
      sortOption = { releaseDate: 1 };
      break;
    default:
      sortOption = { releaseDate: -1 };
  }

  const [music, total] = await Promise.all([
    Music.find({ genre: id, isActive: true })
      .sort(sortOption)
      .skip(skip)
      .limit(parseInt(limit))
      .populate('artist', 'name image country isVerified'),
    Music.countDocuments({ genre: id, isActive: true }),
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
 * @desc    Create genre (Admin)
 * @route   POST /api/genres
 * @access  Private/Admin
 */
exports.createGenre = asyncHandler(async (req, res, next) => {
  const { name, color, icon, description } = req.body;

  // Check if genre already exists
  const existing = await Genre.findOne({ name: { $regex: new RegExp(`^${name}$`, 'i') } });
  if (existing) {
    return next(new ErrorResponse('Genre already exists', 400));
  }

  const genre = await Genre.create({ name, color, icon, description });

  res.status(201).json({
    success: true,
    message: 'Genre created successfully',
    data: genre,
  });
});

/**
 * @desc    Update genre (Admin)
 * @route   PUT /api/genres/:id
 * @access  Private/Admin
 */
exports.updateGenre = asyncHandler(async (req, res, next) => {
  let genre = await Genre.findById(req.params.id);

  if (!genre) {
    return next(new ErrorResponse('Genre not found', 404));
  }

  // Check for duplicate name (excluding current)
  if (req.body.name) {
    const existing = await Genre.findOne({
      name: { $regex: new RegExp(`^${req.body.name}$`, 'i') },
      _id: { $ne: req.params.id },
    });
    if (existing) {
      return next(new ErrorResponse('Genre name already exists', 400));
    }
  }

  genre = await Genre.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Genre updated successfully',
    data: genre,
  });
});

/**
 * @desc    Delete genre (Admin)
 * @route   DELETE /api/genres/:id
 * @access  Private/Admin
 */
exports.deleteGenre = asyncHandler(async (req, res, next) => {
  const genre = await Genre.findById(req.params.id);

  if (!genre) {
    return next(new ErrorResponse('Genre not found', 404));
  }

  // Check if genre has music
  const musicCount = await Music.countDocuments({ genre: genre._id });
  if (musicCount > 0) {
    return next(
      new ErrorResponse(
        `Cannot delete genre with ${musicCount} associated tracks. Reassign tracks first.`,
        400
      )
    );
  }

  await genre.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Genre deleted successfully',
    data: {},
  });
});
