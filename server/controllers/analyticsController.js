/**
 * ═══════════════════════════════════════════════════════════════
 * ANALYTICS CONTROLLER
 * ═══════════════════════════════════════════════════════════════
 * Handles platform analytics and statistics
 * Location: backend/controllers/analyticsController.js
 * ═══════════════════════════════════════════════════════════════
 */

const Music = require('../models/Music');
const Artist = require('../models/Artist');
const Genre = require('../models/Genre');
const User = require('../models/User');
const { asyncHandler } = require('../middleware/errorHandler');

/**
 * @desc    Get platform-wide analytics
 * @route   GET /api/analytics/platform
 * @access  Public
 */
exports.getPlatformAnalytics = asyncHandler(async (req, res, next) => {
  const { year = new Date().getFullYear() } = req.query;
  
  const startDate = new Date(`${year}-01-01`);
  const endDate = new Date(`${year}-12-31`);

  const [
    totalStats,
    topGenres,
    topCountries,
    monthlyTrend,
    totalArtists,
    totalUsers,
  ] = await Promise.all([
    // Total stats
    Music.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: null,
          totalTracks: { $sum: 1 },
          totalViews: { $sum: '$views' },
          totalLikes: { $sum: '$likes' },
        },
      },
    ]),

    // Top genres by track count
    Music.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$genre', count: { $sum: 1 }, totalViews: { $sum: '$views' } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: 'genres',
          localField: '_id',
          foreignField: '_id',
          as: 'genre',
        },
      },
      { $unwind: '$genre' },
      {
        $project: {
          _id: 0,
          genre: { _id: 1, name: 1, color: 1 },
          trackCount: '$count',
          totalViews: 1,
        },
      },
    ]),

    // Top countries
    Music.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$country', count: { $sum: 1 }, totalViews: { $sum: '$views' } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      {
        $project: {
          _id: 0,
          country: '$_id',
          trackCount: '$count',
          totalViews: 1,
        },
      },
    ]),

    // Monthly release trend
    Music.aggregate([
      {
        $match: {
          isActive: true,
          releaseDate: { $gte: startDate, $lte: endDate },
        },
      },
      {
        $group: {
          _id: { $month: '$releaseDate' },
          releases: { $sum: 1 },
          views: { $sum: '$views' },
        },
      },
      { $sort: { _id: 1 } },
      {
        $project: {
          _id: 0,
          month: '$_id',
          releases: 1,
          views: 1,
        },
      },
    ]),

    // Total artists count
    Artist.countDocuments({ isActive: true }),

    // Total users count
    User.countDocuments({ isActive: true }),
  ]);

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const formattedMonthlyTrend = monthlyTrend.map((item) => ({
    month: monthNames[item.month - 1],
    releases: item.releases,
    views: item.views,
  }));

  res.status(200).json({
    success: true,
    data: {
      totalTracks: totalStats[0]?.totalTracks || 0,
      totalViews: totalStats[0]?.totalViews || 0,
      totalLikes: totalStats[0]?.totalLikes || 0,
      totalArtists,
      totalUsers,
      topGenres,
      topCountries,
      monthlyTrend: formattedMonthlyTrend,
    },
  });
});

/**
 * @desc    Get music analytics
 * @route   GET /api/analytics/music/:id
 * @access  Public
 */
exports.getMusicAnalytics = asyncHandler(async (req, res, next) => {
  const music = await Music.findById(req.params.id)
    .populate('artist', 'name')
    .populate('genre', 'name color');

  if (!music) {
    return res.status(404).json({
      success: false,
      message: 'Music not found',
    });
  }

  // Mock analytics data (in production, this would come from actual tracking)
  const analytics = {
    music: {
      _id: music._id,
      title: music.title,
      artist: music.artist,
      genre: music.genre,
    },
    stats: {
      totalViews: music.views,
      totalLikes: music.likes,
      shares: music.shares || 0,
    },
    monthlyGrowth: [
      { month: 'Oct', views: Math.floor(music.views * 0.6), likes: Math.floor(music.likes * 0.6) },
      { month: 'Nov', views: Math.floor(music.views * 0.8), likes: Math.floor(music.likes * 0.8) },
      { month: 'Dec', views: music.views, likes: music.likes },
    ],
    topCountries: [
      { country: 'United States', percentage: 32 },
      { country: 'Nigeria', percentage: 25 },
      { country: 'United Kingdom', percentage: 18 },
      { country: 'Canada', percentage: 12 },
      { country: 'South Africa', percentage: 8 },
    ],
    engagement: {
      averageListenTime: '2:45',
      completionRate: 78,
      saveRate: 12,
    },
  };

  res.status(200).json({
    success: true,
    data: analytics,
  });
});

/**
 * @desc    Get genre analytics
 * @route   GET /api/analytics/genre/:id
 * @access  Public
 */
exports.getGenreAnalytics = asyncHandler(async (req, res, next) => {
  const genre = await Genre.findById(req.params.id);

  if (!genre) {
    return res.status(404).json({
      success: false,
      message: 'Genre not found',
    });
  }

  const [topTracks, stats, topArtists] = await Promise.all([
    Music.find({ genre: genre._id, isActive: true })
      .sort({ views: -1 })
      .limit(10)
      .populate('artist', 'name image'),

    Music.aggregate([
      { $match: { genre: genre._id, isActive: true } },
      {
        $group: {
          _id: null,
          totalTracks: { $sum: 1 },
          totalViews: { $sum: '$views' },
          totalLikes: { $sum: '$likes' },
          avgViews: { $avg: '$views' },
        },
      },
    ]),

    Music.aggregate([
      { $match: { genre: genre._id, isActive: true } },
      { $group: { _id: '$artist', trackCount: { $sum: 1 }, totalViews: { $sum: '$views' } } },
      { $sort: { totalViews: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: 'artists',
          localField: '_id',
          foreignField: '_id',
          as: 'artist',
        },
      },
      { $unwind: '$artist' },
    ]),
  ]);

  res.status(200).json({
    success: true,
    data: {
      genre,
      stats: stats[0] || { totalTracks: 0, totalViews: 0, totalLikes: 0, avgViews: 0 },
      topTracks,
      topArtists,
    },
  });
});

/**
 * @desc    Get production insights for a genre
 * @route   GET /api/analytics/production/:genreName
 * @access  Public
 */
exports.getProductionInsights = asyncHandler(async (req, res, next) => {
  const { genreName } = req.params;

  // Production insights data (could be stored in DB in production)
  const productionGuides = {
    'hip-hop': {
      genre: 'Hip-Hop',
      bpmRange: [60, 100],
      instruments: ['808 Bass', 'Hi-hats', 'Snare/Clap', 'Sampled loops', 'Synthesizers'],
      techniques: ['Sidechain compression', 'Sample chopping', 'Hi-hat rolls', 'Vocal processing'],
      mixingTips: ['Keep 808 mono', 'High-pass other elements', 'Parallel compression on drums'],
      famousProducers: ['Metro Boomin', 'Dr. Dre', 'J Dilla', 'Kanye West'],
    },
    'r&b': {
      genre: 'R&B',
      bpmRange: [60, 90],
      instruments: ['Rhodes/Wurlitzer', 'Smooth bass', 'Strings', 'Synth pads', 'Guitar'],
      techniques: ['Vocal layering', 'Chord extensions', 'Subtle swing', 'Warm reverb'],
      mixingTips: ['Prioritize vocal clarity', 'Warm EQ curves', 'Subtle saturation'],
      famousProducers: ['The Neptunes', 'Babyface', 'Darkchild', 'No I.D.'],
    },
    'afrobeats': {
      genre: 'Afrobeats',
      bpmRange: [100, 128],
      instruments: ['Log drum', 'Shekere', 'Guitar', 'Synth brass', 'Afro piano'],
      techniques: ['Polyrhythmic patterns', 'Call-and-response', 'Guitar riffs'],
      mixingTips: ['Bright percussion', 'Balance log drum with kick', 'Emphasize groove'],
      famousProducers: ['P2J', 'Sarz', 'Masterkraft', 'Pheelz'],
    },
    'edm': {
      genre: 'EDM',
      bpmRange: [120, 150],
      instruments: ['Supersaw synths', 'Sub bass', 'Plucks', 'Risers', 'White noise'],
      techniques: ['Build-up and drops', 'Sidechain pumping', 'Sound design', 'Filter sweeps'],
      mixingTips: ['Heavy limiting', 'Wide stereo imaging', 'Mono bass under 150Hz'],
      famousProducers: ['Martin Garrix', 'Calvin Harris', 'Skrillex', 'Avicii'],
    },
    'jazz': {
      genre: 'Jazz',
      bpmRange: [80, 140],
      instruments: ['Upright bass', 'Drums', 'Piano', 'Saxophone', 'Trumpet'],
      techniques: ['Extended chords', 'Walking bass', 'Swing feel', 'Improvisation'],
      mixingTips: ['Preserve dynamics', 'Natural room ambience', 'Minimal compression'],
      famousProducers: ['Quincy Jones', 'Robert Glasper', 'Terrace Martin'],
    },
  };

  const normalizedName = genreName.toLowerCase().replace(/\s+/g, '-');
  const insights = productionGuides[normalizedName];

  if (!insights) {
    return res.status(404).json({
      success: false,
      message: 'Production insights not found for this genre',
    });
  }

  res.status(200).json({
    success: true,
    data: insights,
  });
});

/**
 * @desc    Get admin dashboard stats
 * @route   GET /api/analytics/admin
 * @access  Private/Admin
 */
exports.getAdminStats = asyncHandler(async (req, res, next) => {
  const [musicStats, userStats, artistStats, recentMusic] = await Promise.all([
    Music.aggregate([
      {
        $facet: {
          total: [{ $count: 'count' }],
          active: [{ $match: { isActive: true } }, { $count: 'count' }],
          trending: [{ $match: { isTrending: true } }, { $count: 'count' }],
          thisMonth: [
            {
              $match: {
                createdAt: {
                  $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
                },
              },
            },
            { $count: 'count' },
          ],
        },
      },
    ]),

    User.aggregate([
      {
        $facet: {
          total: [{ $count: 'count' }],
          active: [{ $match: { isActive: true } }, { $count: 'count' }],
          admins: [{ $match: { role: 'admin' } }, { $count: 'count' }],
          thisMonth: [
            {
              $match: {
                createdAt: {
                  $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
                },
              },
            },
            { $count: 'count' },
          ],
        },
      },
    ]),

    Artist.aggregate([
      {
        $facet: {
          total: [{ $count: 'count' }],
          verified: [{ $match: { isVerified: true } }, { $count: 'count' }],
        },
      },
    ]),

    Music.find({ isActive: true })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('artist', 'name')
      .populate('genre', 'name color'),
  ]);

  res.status(200).json({
    success: true,
    data: {
      music: {
        total: musicStats[0].total[0]?.count || 0,
        active: musicStats[0].active[0]?.count || 0,
        trending: musicStats[0].trending[0]?.count || 0,
        thisMonth: musicStats[0].thisMonth[0]?.count || 0,
      },
      users: {
        total: userStats[0].total[0]?.count || 0,
        active: userStats[0].active[0]?.count || 0,
        admins: userStats[0].admins[0]?.count || 0,
        thisMonth: userStats[0].thisMonth[0]?.count || 0,
      },
      artists: {
        total: artistStats[0].total[0]?.count || 0,
        verified: artistStats[0].verified[0]?.count || 0,
      },
      recentMusic,
    },
  });
});
