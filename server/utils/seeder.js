/**
 * ═══════════════════════════════════════════════════════════════
 * DATABASE SEEDER
 * ═══════════════════════════════════════════════════════════════
 * Seeds database with initial data
 * Location: backend/utils/seeder.js
 * 
 * Usage:
 *   npm run seed          - Seed database
 *   npm run seed:destroy  - Delete all data
 * ═══════════════════════════════════════════════════════════════
 */

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Models
const User = require('../models/User');
const Genre = require('../models/Genre');
const Artist = require('../models/Artist');
const Music = require('../models/Music');
const Favorite = require('../models/Favorite');
const Notification = require('../models/Notification');

// Connect to database
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected for seeding');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  }
};

// ═══════════════════════════════════════════════════════════════
// Seed Data
// ═══════════════════════════════════════════════════════════════

const genres = [
  { name: 'Afrobeats', color: '#FFE66D', icon: '🌍', description: 'Modern African popular music originating from Nigeria' },
  { name: 'Hip-Hop', color: '#FF6B6B', icon: '🎤', description: 'Rhythmic music with rap vocals and beats' },
  { name: 'R&B', color: '#4ECDC4', icon: '💜', description: 'Soulful rhythm and blues music' },
  { name: 'Pop', color: '#FF69B4', icon: '⭐', description: 'Commercial contemporary popular music' },
  { name: 'Amapiano', color: '#06B6D4', icon: '🎹', description: 'South African house music subgenre' },
  { name: 'Electronic', color: '#00D9FF', icon: '🎛️', description: 'Electronic dance music and EDM' },
  { name: 'Jazz', color: '#F59E0B', icon: '🎷', description: 'Improvised instrumental jazz music' },
  { name: 'Soul', color: '#EC4899', icon: '❤️', description: 'Gospel-influenced African American music' },
  { name: 'Reggae', color: '#22C55E', icon: '🇯🇲', description: 'Jamaican music with offbeat rhythms' },
  { name: 'Rock', color: '#8B5CF6', icon: '🎸', description: 'Guitar-driven rock and alternative music' },
];

const artists = [
  {
    name: 'Wizkid',
    country: 'Nigeria',
    bio: 'Ayodeji Ibrahim Balogun, known professionally as Wizkid, is a Nigerian singer and songwriter. He is one of the biggest and most influential African artists of all time.',
    isVerified: true,
    socialLinks: { instagram: 'wizkidayo', spotify: 'wizkid', twitter: 'wiaboriii' },
    stats: { totalTracks: 85, totalViews: 450000000, monthlyListeners: 45000000 },
  },
  {
    name: 'Burna Boy',
    country: 'Nigeria',
    bio: 'Damini Ebunoluwa Ogulu, known professionally as Burna Boy, is a Nigerian singer, songwriter, rapper, and record producer. He is a Grammy Award-winning artist.',
    isVerified: true,
    socialLinks: { instagram: 'burnaboygram', spotify: 'burnaboy' },
    stats: { totalTracks: 120, totalViews: 380000000, monthlyListeners: 38000000 },
  },
  {
    name: 'Rema',
    country: 'Nigeria',
    bio: 'Divine Ikubor, known professionally as Rema, is a Nigerian singer, songwriter, and rapper. His hit "Calm Down" became a global phenomenon.',
    isVerified: true,
    socialLinks: { instagram: 'heisrema', spotify: 'rloona' },
    stats: { totalTracks: 45, totalViews: 520000000, monthlyListeners: 52000000 },
  },
  {
    name: 'Tyla',
    country: 'South Africa',
    bio: 'Tyla Laura Seethal is a South African singer and songwriter. Her hit "Water" became a viral sensation and topped charts worldwide.',
    isVerified: true,
    socialLinks: { instagram: 'tikisenegal' },
    stats: { totalTracks: 25, totalViews: 280000000, monthlyListeners: 35000000 },
  },
  {
    name: 'Davido',
    country: 'Nigeria',
    bio: 'David Adedeji Adeleke, known professionally as Davido, is a Nigerian-American singer, songwriter, and record producer.',
    isVerified: true,
    socialLinks: { instagram: 'davido', spotify: 'davido' },
    stats: { totalTracks: 95, totalViews: 420000000, monthlyListeners: 42000000 },
  },
  {
    name: 'Asake',
    country: 'Nigeria',
    bio: 'Ahmed Ololade Asake is a Nigerian singer, songwriter, and performer. He rose to prominence with his unique Amapiano-infused sound.',
    isVerified: true,
    socialLinks: { instagram: 'asaboriii' },
    stats: { totalTracks: 35, totalViews: 180000000, monthlyListeners: 28000000 },
  },
];

const musicData = [
  {
    title: 'Essence',
    artistName: 'Wizkid',
    genreName: 'Afrobeats',
    country: 'Nigeria',
    releaseDate: '2020-10-30',
    youtubeLink: 'https://youtube.com/watch?v=example1',
    description: 'A smooth Afrobeats track featuring Tems that became a global hit.',
    views: 25000000,
    likes: 1800000,
    isTrending: true,
  },
  {
    title: 'Last Last',
    artistName: 'Burna Boy',
    genreName: 'Afrobeats',
    country: 'Nigeria',
    releaseDate: '2022-05-13',
    youtubeLink: 'https://youtube.com/watch?v=example2',
    description: 'A heartbreak anthem that samples Toni Braxton.',
    views: 18000000,
    likes: 1450000,
    isTrending: true,
  },
  {
    title: 'Calm Down',
    artistName: 'Rema',
    genreName: 'Afrobeats',
    country: 'Nigeria',
    releaseDate: '2022-02-11',
    youtubeLink: 'https://youtube.com/watch?v=example3',
    description: 'A viral hit that became one of the biggest songs globally.',
    views: 32000000,
    likes: 2200000,
    isTrending: true,
  },
  {
    title: 'Water',
    artistName: 'Tyla',
    genreName: 'Amapiano',
    country: 'South Africa',
    releaseDate: '2023-07-28',
    youtubeLink: 'https://youtube.com/watch?v=example4',
    description: 'A sensational Amapiano track that took over the world.',
    views: 41000000,
    likes: 3100000,
    isTrending: true,
  },
  {
    title: 'Unavailable',
    artistName: 'Davido',
    genreName: 'Afrobeats',
    country: 'Nigeria',
    releaseDate: '2023-03-31',
    youtubeLink: 'https://youtube.com/watch?v=example5',
    description: 'A catchy Afrobeats track from the Timeless album.',
    views: 6800000,
    likes: 520000,
    isTrending: true,
  },
  {
    title: 'Organise',
    artistName: 'Asake',
    genreName: 'Amapiano',
    country: 'Nigeria',
    releaseDate: '2022-04-08',
    youtubeLink: 'https://youtube.com/watch?v=example6',
    description: 'A breakthrough hit that established Asake as a major artist.',
    views: 12000000,
    likes: 890000,
    isTrending: false,
  },
];

// ═══════════════════════════════════════════════════════════════
// Seeding Functions
// ═══════════════════════════════════════════════════════════════

const seedDatabase = async () => {
  try {
    console.log('\n🌱 Starting database seeding...\n');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Genre.deleteMany({}),
      Artist.deleteMany({}),
      Music.deleteMany({}),
      Favorite.deleteMany({}),
      Notification.deleteMany({}),
    ]);
    console.log('   ✅ Existing data cleared');

    // Create admin user
    console.log('\n👤 Creating admin user...');
    const adminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@123456', 12);
    const admin = await User.create({
      username: process.env.ADMIN_USERNAME || 'admin',
      email: process.env.ADMIN_EMAIL || 'admin@musicverse.com',
      password: adminPassword,
      role: 'admin',
    });
    console.log(`   ✅ Admin created: ${admin.email}`);

    // Create demo user
    console.log('\n👤 Creating demo user...');
    const demoPassword = await bcrypt.hash('demo123', 12);
    const demoUser = await User.create({
      username: 'demo',
      email: 'demo@musicverse.com',
      password: demoPassword,
      role: 'user',
    });
    console.log(`   ✅ Demo user created: ${demoUser.email}`);

    // Create genres
    console.log('\n🎵 Creating genres...');
    const createdGenres = await Genre.insertMany(genres);
    console.log(`   ✅ ${createdGenres.length} genres created`);

    // Create genre map for reference
    const genreMap = {};
    createdGenres.forEach((g) => {
      genreMap[g.name] = g._id;
    });

    // Create artists
    console.log('\n🎤 Creating artists...');
    const artistsWithGenres = artists.map((artist) => ({
      ...artist,
      genres: [genreMap['Afrobeats'], genreMap['Amapiano']].filter(Boolean).slice(0, 2),
    }));
    const createdArtists = await Artist.insertMany(artistsWithGenres);
    console.log(`   ✅ ${createdArtists.length} artists created`);

    // Create artist map for reference
    const artistMap = {};
    createdArtists.forEach((a) => {
      artistMap[a.name] = a._id;
    });

    // Create music
    console.log('\n🎶 Creating music tracks...');
    const musicToCreate = musicData.map((music) => ({
      title: music.title,
      artist: artistMap[music.artistName],
      genre: genreMap[music.genreName],
      country: music.country,
      releaseDate: new Date(music.releaseDate),
      youtubeLink: music.youtubeLink,
      description: music.description,
      views: music.views,
      likes: music.likes,
      isTrending: music.isTrending,
      addedBy: admin._id,
    }));
    const createdMusic = await Music.insertMany(musicToCreate);
    console.log(`   ✅ ${createdMusic.length} music tracks created`);

    // Create some favorites for demo user
    console.log('\n❤️  Creating demo favorites...');
    const favorites = createdMusic.slice(0, 3).map((music) => ({
      user: demoUser._id,
      music: music._id,
    }));
    await Favorite.insertMany(favorites);
    console.log(`   ✅ ${favorites.length} favorites created`);

    // Create welcome notification for demo user
    console.log('\n🔔 Creating welcome notification...');
    await Notification.create({
      user: demoUser._id,
      type: 'system',
      title: 'Welcome to MusicVerse!',
      message: 'Thanks for joining MusicVerse. Start exploring music from around the world!',
    });
    console.log('   ✅ Welcome notification created');

    // Summary
    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log('                    🎉 SEEDING COMPLETE! 🎉                      ');
    console.log('═══════════════════════════════════════════════════════════════');
    console.log(`   📊 Statistics:`);
    console.log(`      • Users: 2 (1 admin, 1 demo)`);
    console.log(`      • Genres: ${createdGenres.length}`);
    console.log(`      • Artists: ${createdArtists.length}`);
    console.log(`      • Music: ${createdMusic.length}`);
    console.log(`      • Favorites: ${favorites.length}`);
    console.log('');
    console.log(`   🔐 Admin Credentials:`);
    console.log(`      • Email: ${admin.email}`);
    console.log(`      • Password: ${process.env.ADMIN_PASSWORD || 'Admin@123456'}`);
    console.log('');
    console.log(`   👤 Demo Credentials:`);
    console.log(`      • Email: demo@musicverse.com`);
    console.log(`      • Password: demo123`);
    console.log('═══════════════════════════════════════════════════════════════\n');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Seeding error:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
};

const destroyDatabase = async () => {
  try {
    console.log('\n🗑️  Destroying all data...\n');

    await Promise.all([
      User.deleteMany({}),
      Genre.deleteMany({}),
      Artist.deleteMany({}),
      Music.deleteMany({}),
      Favorite.deleteMany({}),
      Notification.deleteMany({}),
    ]);

    console.log('✅ All data destroyed successfully!\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Destroy error:', error.message);
    process.exit(1);
  }
};

// ═══════════════════════════════════════════════════════════════
// Run Seeder
// ═══════════════════════════════════════════════════════════════

const run = async () => {
  await connectDB();

  if (process.argv[2] === '--destroy' || process.argv[2] === '-d') {
    await destroyDatabase();
  } else {
    await seedDatabase();
  }
};

run();
