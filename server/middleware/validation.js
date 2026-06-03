/**
 * ═══════════════════════════════════════════════════════════════
 * VALIDATION MIDDLEWARE
 * ═══════════════════════════════════════════════════════════════
 * Input validation rules using express-validator
 * Location: backend/middleware/validation.js
 * ═══════════════════════════════════════════════════════════════
 */

const { body, param, query, validationResult } = require('express-validator');

/**
 * Middleware to check validation results
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const messages = errors.array().map((err) => err.msg);
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: messages,
    });
  }
  
  next();
};

/**
 * User registration validation rules
 */
const registerRules = [
  body('username')
    .trim()
    .notEmpty().withMessage('Username is required')
    .isLength({ min: 3, max: 30 }).withMessage('Username must be 3-30 characters')
    .matches(/^[a-zA-Z0-9_]+$/).withMessage('Username can only contain letters, numbers, and underscores'),
  
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email')
    .normalizeEmail(),
  
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
    .matches(/\d/).withMessage('Password must contain at least one number'),
];

/**
 * User login validation rules
 */
const loginRules = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email'),
  
  body('password')
    .notEmpty().withMessage('Password is required'),
];

/**
 * Music creation/update validation rules
 */
const musicRules = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
  
  body('artist')
    .notEmpty().withMessage('Artist is required')
    .isMongoId().withMessage('Invalid artist ID'),
  
  body('genre')
    .notEmpty().withMessage('Genre is required')
    .isMongoId().withMessage('Invalid genre ID'),
  
  body('country')
    .trim()
    .notEmpty().withMessage('Country is required'),
  
  body('releaseDate')
    .notEmpty().withMessage('Release date is required')
    .isISO8601().withMessage('Invalid date format'),
  
  body('youtubeLink')
    .optional()
    .matches(/^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/)
    .withMessage('Invalid YouTube URL'),
  
  body('spotifyLink')
    .optional()
    .matches(/^(https?:\/\/)?(open\.)?spotify\.com\/.+$/)
    .withMessage('Invalid Spotify URL'),
];

/**
 * Artist creation/update validation rules
 */
const artistRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('Artist name is required')
    .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
  
  body('country')
    .trim()
    .notEmpty().withMessage('Country is required'),
  
  body('bio')
    .optional()
    .isLength({ max: 2000 }).withMessage('Bio cannot exceed 2000 characters'),
  
  body('genres')
    .optional()
    .isArray().withMessage('Genres must be an array'),
  
  body('genres.*')
    .optional()
    .isMongoId().withMessage('Invalid genre ID'),
];

/**
 * Genre creation/update validation rules
 */
const genreRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('Genre name is required')
    .isLength({ max: 50 }).withMessage('Name cannot exceed 50 characters'),
  
  body('color')
    .notEmpty().withMessage('Color is required')
    .matches(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/).withMessage('Invalid hex color'),
  
  body('description')
    .optional()
    .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
];

/**
 * MongoDB ObjectId parameter validation
 */
const mongoIdParam = [
  param('id')
    .isMongoId().withMessage('Invalid ID format'),
];

/**
 * Pagination query validation
 */
const paginationRules = [
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
];

/**
 * Music filter query validation
 */
const musicFilterRules = [
  ...paginationRules,
  
  query('genre')
    .optional()
    .isMongoId().withMessage('Invalid genre ID'),
  
  query('country')
    .optional()
    .trim(),
  
  query('year')
    .optional()
    .isInt({ min: 1900, max: 2100 }).withMessage('Invalid year'),
  
  query('sort')
    .optional()
    .isIn(['newest', 'oldest', 'popular', 'trending']).withMessage('Invalid sort option'),
  
  query('search')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Search query too long'),
];

module.exports = {
  validate,
  registerRules,
  loginRules,
  musicRules,
  artistRules,
  genreRules,
  mongoIdParam,
  paginationRules,
  musicFilterRules,
};
