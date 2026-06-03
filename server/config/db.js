// ═══════════════════════════════════════════════════════════════
// FILE: backend/config/db.js
// PURPOSE: MongoDB connection using Mongoose
// ═══════════════════════════════════════════════════════════════
// HOW TO CREATE THIS FILE IN VS CODE:
//   1. Right-click the "backend" folder
//   2. Click "New Folder" → type "config" → press Enter
//   3. Right-click the new "config" folder
//   4. Click "New File" → type "db.js" → press Enter
//   5. Paste this entire code → Ctrl+S to save
// ═══════════════════════════════════════════════════════════════

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Connect to MongoDB using the URI from .env file
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      maxPoolSize: 10,                    // Maximum number of connections in the pool
      serverSelectionTimeoutMS: 5000,     // Timeout after 5 seconds if server can't be found
      socketTimeoutMS: 45000,             // Close sockets after 45 seconds of inactivity
    });

    console.log(`\n🍃 MongoDB Connected: ${conn.connection.host}`);
    console.log(`   Database: ${conn.connection.name}`);

    // ─── Connection Event Handlers ───────────────────────────

    // Log any errors that happen AFTER initial connection
    mongoose.connection.on('error', (err) => {
      console.error(`❌ MongoDB connection error: ${err}`);
    });

    // Log when database disconnects
    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️  MongoDB disconnected. Attempting to reconnect...');
    });

    // Log when database reconnects
    mongoose.connection.on('reconnected', () => {
      console.log('🔄 MongoDB reconnected');
    });

    // ─── Graceful Shutdown ───────────────────────────────────
    // When you press Ctrl+C in terminal, close the DB connection cleanly
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('\n👋 MongoDB connection closed through app termination');
      process.exit(0);
    });

    return conn;

  } catch (error) {
    // If initial connection fails, log error and stop the server
    console.error(`\n❌ MongoDB Connection Error: ${error.message}`);
    console.error('   Make sure:');
    console.error('   1. MongoDB is running (locally or Atlas)');
    console.error('   2. MONGODB_URI in .env is correct');
    console.error('   3. Your IP is whitelisted in MongoDB Atlas');
    process.exit(1); // Exit with failure code
  }
};

module.exports = connectDB;
