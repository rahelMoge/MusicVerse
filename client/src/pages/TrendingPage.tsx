import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Play, Heart, Eye, Calendar } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { openVideoModal } from '../slices/uiSlice';
import { Music } from '../types';
import { formatNumber, formatDate, getCountryFlagByName } from '../utils/formatters';

const mockTrending: Music[] = [
  {
    _id: '1',
    title: 'Essence',
    artist: { _id: 'a1', name: 'Wizkid ft. Tems', image: '', country: 'Nigeria', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g1', name: 'Afrobeats', color: '#FFE66D' },
    country: 'Nigeria',
    releaseDate: '2024-03-15',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
    views: 25000000,
    likes: 1800000,
    isTrending: true,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '2',
    title: 'Water',
    artist: { _id: 'a4', name: 'Tyla', image: '', country: 'South Africa', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g2', name: 'Amapiano', color: '#06B6D4' },
    country: 'South Africa',
    releaseDate: '2024-03-01',
    thumbnail: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=400',
    views: 41000000,
    likes: 3100000,
    isTrending: true,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '3',
    title: 'Calm Down',
    artist: { _id: 'a3', name: 'Rema', image: '', country: 'Nigeria', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g1', name: 'Afrobeats', color: '#FFE66D' },
    country: 'Nigeria',
    releaseDate: '2024-01-20',
    thumbnail: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400',
    views: 32000000,
    likes: 2200000,
    isTrending: true,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '4',
    title: 'Anti-Hero',
    artist: { _id: 'a10', name: 'Taylor Swift', image: '', country: 'United States', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g4', name: 'Pop', color: '#FF69B4' },
    country: 'United States',
    releaseDate: '2024-01-28',
    thumbnail: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400',
    views: 35000000,
    likes: 2850000,
    isTrending: true,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '5',
    title: 'Last Last',
    artist: { _id: 'a2', name: 'Burna Boy', image: '', country: 'Nigeria', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g1', name: 'Afrobeats', color: '#FFE66D' },
    country: 'Nigeria',
    releaseDate: '2024-02-28',
    thumbnail: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400',
    views: 18000000,
    likes: 1450000,
    isTrending: true,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '6',
    title: 'Flowers',
    artist: { _id: 'a8', name: 'Miley Cyrus', image: '', country: 'United States', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g4', name: 'Pop', color: '#FF69B4' },
    country: 'United States',
    releaseDate: '2024-01-05',
    thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400',
    views: 21000000,
    likes: 1650000,
    isTrending: true,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '7',
    title: 'Unavailable',
    artist: { _id: 'a5', name: 'Davido', image: '', country: 'Nigeria', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g1', name: 'Afrobeats', color: '#FFE66D' },
    country: 'Nigeria',
    releaseDate: '2024-03-18',
    thumbnail: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400',
    views: 6800000,
    likes: 520000,
    isTrending: true,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '8',
    title: 'Rich Flex',
    artist: { _id: 'a9', name: 'Drake & 21 Savage', image: '', country: 'Canada', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g5', name: 'Hip-Hop', color: '#FF6B6B' },
    country: 'Canada',
    releaseDate: '2024-02-15',
    thumbnail: 'https://images.unsplash.com/photo-1485579149621-3123dd979885?w=400',
    views: 17500000,
    likes: 1420000,
    isTrending: true,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '9',
    title: 'Snooze',
    artist: { _id: 'a6', name: 'SZA', image: '', country: 'United States', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g3', name: 'R&B', color: '#4ECDC4' },
    country: 'United States',
    releaseDate: '2024-03-16',
    thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400',
    views: 9200000,
    likes: 780000,
    isTrending: true,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '10',
    title: 'City Boys',
    artist: { _id: 'a2', name: 'Burna Boy', image: '', country: 'Nigeria', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g1', name: 'Afrobeats', color: '#FFE66D' },
    country: 'Nigeria',
    releaseDate: '2024-03-20',
    thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400',
    views: 4500000,
    likes: 350000,
    isTrending: true,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
];

const TrendingPage: React.FC = () => {
  const dispatch = useDispatch();
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('week');

  const sortedMusic = [...mockTrending].sort((a, b) => b.views - a.views);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center animate-pulse-glow">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Trending</h1>
            <p className="text-gray-400">Top tracks right now</p>
          </div>
        </div>

        {/* Time Range Selector */}
        <div className="flex gap-2">
          {(['week', 'month', 'year'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeRange === range
                  ? 'bg-purple-500 text-white'
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              This {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {sortedMusic.slice(0, 3).map((music, index) => (
          <motion.div
            key={music._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="glass-card rounded-2xl overflow-hidden group relative"
          >
            {/* Rank Badge */}
            <div className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-xl font-bold shadow-lg">
              {index + 1}
            </div>

            <div className="aspect-video relative overflow-hidden">
              <img
                src={music.thumbnail}
                alt={music.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <button
                onClick={() => dispatch(openVideoModal(music.youtubeLink || ''))}
                className="play-button absolute bottom-4 right-4 w-12 h-12 rounded-full flex items-center justify-center"
              >
                <Play className="w-5 h-5 text-white fill-white ml-0.5" />
              </button>
            </div>

            <div className="p-4">
              <h3 className="text-lg font-bold mb-1 truncate">{music.title}</h3>
              <p className="text-gray-400 text-sm mb-3">
                {typeof music.artist === 'object' ? music.artist.name : music.artist}
              </p>
              
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-4 text-gray-400">
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {formatNumber(music.views)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    {formatNumber(music.likes)}
                  </span>
                </div>
                <span
                  className="px-2 py-1 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: `${music.genre.color}20`,
                    color: music.genre.color,
                  }}
                >
                  {music.genre.name}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Trending List */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-white/5">
          <h2 className="text-xl font-bold">Full Trending Chart</h2>
        </div>
        
        <div className="divide-y divide-white/5">
          {sortedMusic.map((music, index) => (
            <motion.div
              key={music._id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className="flex items-center gap-4 p-4 hover:bg-white/5 transition-colors group"
            >
              {/* Rank */}
              <div className={`w-8 text-center font-bold ${
                index < 3 ? 'text-yellow-500' : 'text-gray-500'
              }`}>
                {index + 1}
              </div>

              {/* Thumbnail */}
              <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={music.thumbnail}
                  alt={music.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => dispatch(openVideoModal(music.youtubeLink || ''))}
                  className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                >
                  <Play className="w-5 h-5 text-white fill-white" />
                </button>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold truncate">{music.title}</h4>
                <p className="text-sm text-gray-400 truncate">
                  {typeof music.artist === 'object' ? music.artist.name : music.artist}
                </p>
              </div>

              {/* Genre */}
              <div className="hidden md:block">
                <span
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: `${music.genre.color}20`,
                    color: music.genre.color,
                  }}
                >
                  {music.genre.name}
                </span>
              </div>

              {/* Country */}
              <div className="hidden lg:flex items-center gap-2 text-sm text-gray-400">
                {getCountryFlagByName(music.country)} {music.country}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {formatNumber(music.views)}
                </span>
                <span className="hidden sm:flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  {formatNumber(music.likes)}
                </span>
              </div>

              {/* Date */}
              <div className="hidden xl:flex items-center gap-1 text-sm text-gray-500">
                <Calendar className="w-4 h-4" />
                {formatDate(music.releaseDate)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrendingPage;
