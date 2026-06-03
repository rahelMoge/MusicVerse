/**
 * ═══════════════════════════════════════════════════════════════
 * AUTH ROUTES
 * ═══════════════════════════════════════════════════════════════
 * Authentication endpoints
 * Location: backend/routes/authRoutes.js
 * ═══════════════════════════════════════════════════════════════
 */

const express = require('express');
const router = express.Router();

const {
  register,
  login,
  logout,
  getMe,
  getProfile,
  updateProfile,
  updatePassword,
  deleteAccount,
} = require('../controllers/authController');

const { protect } = require('../middleware/auth');
const { uploadAvatar } = require('../config/cloudinary');
const { registerRules, loginRules, validate } = require('../middleware/validation');

// Public routes
router.post('/register', registerRules, validate, register);
router.post('/login', loginRules, validate, login);

// Protected routes
router.use(protect); // All routes below require authentication

router.post('/logout', logout);
router.get('/me', getMe);
router.get('/profile', getProfile);
router.put('/profile', uploadAvatar.single('avatar'), updateProfile);
router.put('/password', updatePassword);
router.delete('/account', deleteAccount);

module.exports = router;
