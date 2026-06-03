/**
 * ═══════════════════════════════════════════════════════════════
 *                    🎵 MUSICVERSE API SERVER 🎵
 * ═══════════════════════════════════════════════════════════════
 * 
 * Main Express.js server entry point
 * Location: backend/server.js
 * 
 * Features:
 * - Express.js REST API
 * - MongoDB with Mongoose
 * - JWT Authentication
 * - CORS configuration
 * - Rate limiting
 * - Security middleware (helmet)
 * - Request logging (morgan)
 * - Error handling
 * - Image uploads (Cloudinary)
 * 
 * ═══════════════════════════════════════════════════════════════
 */

// Load environment variables FIRST
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const cookieParser = require('cookie-parser');

// Database connection
const connectDB = require('./config/db');

// Routes
const {
  authRoutes,
  musicRoutes,
  artistRoutes,
  genreRoutes,
  favoriteRoutes,
  notificationRoutes,
  analyticsRoutes,
} = require('./routes');

// Error handling
const { errorHandler, notFound } = require('./middleware/errorHandler');

// ═══════════════════════════════════════════════════════════════
// Initialize Express App
// ═══════════════════════════════════════════════════════════════

const app = express();

// ═══════════════════════════════════════════════════════════════
// Connect to Database
// ═══════════════════════════════════════════════════════════════

connectDB();

// ═══════════════════════════════════════════════════════════════
// Security Middleware
// ═══════════════════════════════════════════════════════════════

// Set security HTTP headers
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));

// Sanitize request data against NoSQL injection
app.use(mongoSanitize());

// Rate limiting - 100 requests per 15 minutes
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Apply rate limiting to API routes
app.use('/api', limiter);

// ═══════════════════════════════════════════════════════════════
// CORS Configuration
// ═══════════════════════════════════════════════════════════════

const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, curl, Postman)
    if (!origin) return callback(null, true);
    
    const allowedOrigins = [
      process.env.CLIENT_URL,
      'http://localhost:5173',
      'http://localhost:3000',
      'http://127.0.0.1:5173',
    ].filter(Boolean);

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.warn(`CORS blocked origin: ${origin}`);
      callback(null, true); // Allow in development, restrict in production
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
};

app.use(cors(corsOptions));

// Handle preflight requests
app.options('*', cors(corsOptions));

// ═══════════════════════════════════════════════════════════════
// Body Parsing Middleware
// ═══════════════════════════════════════════════════════════════

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// ═══════════════════════════════════════════════════════════════
// Logging Middleware
// ═══════════════════════════════════════════════════════════════

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// ═══════════════════════════════════════════════════════════════
// Health Check Route
// ═══════════════════════════════════════════════════════════════

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: '🎵 MusicVerse API is running',
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// ═══════════════════════════════════════════════════════════════
// API Routes
// ═══════════════════════════════════════════════════════════════

app.use('/api/auth', authRoutes);
app.use('/api/music', musicRoutes);
app.use('/api/artists', artistRoutes);
app.use('/api/genres', genreRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/analytics', analyticsRoutes);

// ═══════════════════════════════════════════════════════════════
// API Documentation Route
// ═══════════════════════════════════════════════════════════════

app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: '🎵 Welcome to MusicVerse API',
    version: '1.0.0',
    documentation: 'https://github.com/musicverse/api-docs',
    endpoints: {
      auth: {
        'POST /api/auth/register': 'Register new user',
        'POST /api/auth/login': 'Login user',
        'GET /api/auth/me': 'Get current user (auth required)',
        'PUT /api/auth/profile': 'Update profile (auth required)',
      },
      music: {
        'GET /api/music': 'Get all music (with filters)',
        'GET /api/music/:id': 'Get music by ID',
        'GET /api/music/trending': 'Get trending music',
        'GET /api/music/latest': 'Get latest releases',
        'GET /api/music/search?q=query': 'Search music',
      },
      artists: {
        'GET /api/artists': 'Get all artists',
        'GET /api/artists/:id': 'Get artist by ID',
        'GET /api/artists/:id/music': 'Get artist music',
        'GET /api/artists/top': 'Get top artists',
      },
      genres: {
        'GET /api/genres': 'Get all genres',
        'GET /api/genres/:id': 'Get genre by ID',
        'GET /api/genres/:id/music': 'Get music by genre',
      },
      favorites: {
        'GET /api/favorites': 'Get user favorites (auth required)',
        'POST /api/favorites/:musicId': 'Add to favorites',
        'DELETE /api/favorites/:musicId': 'Remove from favorites',
      },
      analytics: {
        'GET /api/analytics/platform': 'Get platform analytics',
        'GET /api/analytics/music/:id': 'Get music analytics',
        'GET /api/analytics/production/:genre': 'Get production insights',
      },
    },
  });
});

// ═══════════════════════════════════════════════════════════════
// Error Handling
// ═══════════════════════════════════════════════════════════════

// 404 handler
app.use(notFound);

// Global error handler
app.use(errorHandler);

// ═══════════════════════════════════════════════════════════════
// Start Server
// ═══════════════════════════════════════════════════════════════

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log('\n═══════════════════════════════════════════════════════════════');
  console.log('                  🎵 MUSICVERSE API SERVER 🎵                    ');
  console.log('═══════════════════════════════════════════════════════════════');
  console.log(`   🚀 Server running on port ${PORT}`);
  console.log(`   📍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`   🌐 API URL: http://localhost:${PORT}/api`);
  console.log(`   💚 Health: http://localhost:${PORT}/api/health`);
  console.log('═══════════════════════════════════════════════════════════════\n');
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error(`\n❌ Unhandled Rejection: ${err.message}`);
  console.error(err.stack);
  
  // Close server & exit process
  server.close(() => {
    process.exit(1);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error(`\n❌ Uncaught Exception: ${err.message}`);
  console.error(err.stack);
  process.exit(1);
});

module.exports = app;
