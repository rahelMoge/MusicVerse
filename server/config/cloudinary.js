// ═══════════════════════════════════════════════════════════════
// FILE: backend/config/cloudinary.js
// PURPOSE: Image upload configuration using Cloudinary + Multer
// ═══════════════════════════════════════════════════════════════
// HOW TO CREATE THIS FILE IN VS CODE:
//   1. Right-click the "backend/config" folder
//   2. Click "New File" → type "cloudinary.js" → press Enter
//   3. Paste this entire code → Ctrl+S to save
//
// BEFORE USING:
//   1. Create free account at https://cloudinary.com
//   2. Go to Dashboard → copy Cloud Name, API Key, API Secret
//   3. Put them in your .env file
// ═══════════════════════════════════════════════════════════════

const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

// ─── Configure Cloudinary with your credentials from .env ────
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ─── Storage: Music Thumbnails (500x500) ─────────────────────
const thumbnailStorage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'musicverse/thumbnails',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [
      { width: 500, height: 500, crop: 'fill', gravity: 'center' },
      { quality: 'auto:good' },
    ],
  },
});

// ─── Storage: Artist Profile Images (400x400) ────────────────
const artistStorage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'musicverse/artists',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [
      { width: 400, height: 400, crop: 'fill', gravity: 'face' },
      { quality: 'auto:good' },
    ],
  },
});

// ─── Storage: User Avatars (200x200) ─────────────────────────
const avatarStorage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'musicverse/avatars',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [
      { width: 200, height: 200, crop: 'fill', gravity: 'face' },
      { quality: 'auto:good' },
    ],
  },
});

// ─── File Filter: Only allow image files ─────────────────────
const imageFileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);    // Accept the file
  } else {
    cb(new Error('Only image files are allowed! (jpg, png, webp)'), false);
  }
};

// ─── Multer Upload Instances ─────────────────────────────────
// Use these in your routes like: uploadThumbnail.single('thumbnail')

const uploadThumbnail = multer({
  storage: thumbnailStorage,
  fileFilter: imageFileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },   // 5MB max
});

const uploadArtistImage = multer({
  storage: artistStorage,
  fileFilter: imageFileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },   // 5MB max
});

const uploadAvatar = multer({
  storage: avatarStorage,
  fileFilter: imageFileFilter,
  limits: { fileSize: 2 * 1024 * 1024 },   // 2MB max
});

// ─── Helper: Delete image from Cloudinary ────────────────────
const deleteImage = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error('Error deleting image from Cloudinary:', error);
    throw error;
  }
};

// ─── Helper: Extract public_id from Cloudinary URL ──────────
const getPublicIdFromUrl = (url) => {
  if (!url) return null;
  const matches = url.match(/\/v\d+\/(.+)\.[a-z]+$/);
  return matches ? matches[1] : null;
};

// ─── Export everything ───────────────────────────────────────
module.exports = {
  cloudinary,
  uploadThumbnail,
  uploadArtistImage,
  uploadAvatar,
  deleteImage,
  getPublicIdFromUrl,
};
