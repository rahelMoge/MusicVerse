import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Sparkles,
  ArrowRight,
  Play,
  Music2,
  Mic2,
  BarChart3,
  Cpu,
  Globe,
  Heart,
} from 'lucide-react';
import MusicCard from '../components/music/MusicCard';
import { Music, Genre } from '../types';
import { formatNumber } from '../utils/formatters';

// Mock data for demo
const mockTrending: Music[] = [
  {
    _id: '1',
    title: 'Essence',
    artist: { _id: 'a1', name: 'Wizkid', image: '', country: 'Nigeria', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g1', name: 'Afrobeats', color: '#FFE66D' },
    country: 'Nigeria',
    releaseDate: '2024-03-15',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
    views: 2500000,
    likes: 180000,
    isTrending: true,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '2',
    title: 'Last Last',
    artist: { _id: 'a2', name: 'Burna Boy', image: '', country: 'Nigeria', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g1', name: 'Afrobeats', color: '#FFE66D' },
    country: 'Nigeria',
    releaseDate: '2024-02-28',
    thumbnail: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400',
    views: 1800000,
    likes: 145000,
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
    views: 3200000,
    likes: 220000,
    isTrending: true,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '4',
    title: 'Water',
    artist: { _id: 'a4', name: 'Tyla', image: '', country: 'South Africa', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g2', name: 'Amapiano', color: '#06B6D4' },
    country: 'South Africa',
    releaseDate: '2024-03-01',
    thumbnail: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=400',
    views: 4100000,
    likes: 310000,
    isTrending: true,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
];

const mockLatest: Music[] = [
  {
    _id: '5',
    title: 'City Boys',
    artist: { _id: 'a2', name: 'Burna Boy', image: '', country: 'Nigeria', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g1', name: 'Afrobeats', color: '#FFE66D' },
    country: 'Nigeria',
    releaseDate: '2024-03-20',
    thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400',
    views: 450000,
    likes: 35000,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '6',
    title: 'Unavailable',
    artist: { _id: 'a5', name: 'Davido', image: '', country: 'Nigeria', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g1', name: 'Afrobeats', color: '#FFE66D' },
    country: 'Nigeria',
    releaseDate: '2024-03-18',
    thumbnail: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400',
    views: 680000,
    likes: 52000,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '7',
    title: 'Snooze',
    artist: { _id: 'a6', name: 'SZA', image: '', country: 'United States', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g3', name: 'R&B', color: '#4ECDC4' },
    country: 'United States',
    releaseDate: '2024-03-16',
    thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400',
    views: 920000,
    likes: 78000,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '8',
    title: 'Die With A Smile',
    artist: { _id: 'a7', name: 'Lady Gaga', image: '', country: 'United States', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g4', name: 'Pop', color: '#FF69B4' },
    country: 'United States',
    releaseDate: '2024-03-14',
    thumbnail: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400',
    views: 1200000,
    likes: 95000,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
];

const mockGenres: Genre[] = [
  { _id: 'g1', name: 'Afrobeats', color: '#FFE66D', trackCount: 1250 },
  { _id: 'g2', name: 'Hip-Hop', color: '#FF6B6B', trackCount: 2100 },
  { _id: 'g3', name: 'R&B', color: '#4ECDC4', trackCount: 980 },
  { _id: 'g4', name: 'Pop', color: '#FF69B4', trackCount: 1650 },
  { _id: 'g5', name: 'Electronic', color: '#00D9FF', trackCount: 720 },
  { _id: 'g6', name: 'Jazz', color: '#F59E0B', trackCount: 450 },
];

const features = [
  {
    icon: Music2,
    title: 'Discover Music',
    description: 'Explore tracks from around the world with our curated collections.',
    color: '#8B5CF6',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    description: 'Deep insights into music trends, listener data, and performance metrics.',
    color: '#06B6D4',
  },
  {
    icon: Mic2,
    title: 'Production Insights',
    description: 'Learn how your favorite songs are made with detailed production guides.',
    color: '#F472B6',
  },
  {
    icon: Cpu,
    title: 'AI Tools',
    description: 'Access cutting-edge AI tools for music creation and mastering.',
    color: '#10B981',
  },
];

const stats = [
  { label: 'Tracks', value: 15000, icon: Music2 },
  { label: 'Artists', value: 2500, icon: Mic2 },
  { label: 'Countries', value: 85, icon: Globe },
  { label: 'Monthly Listeners', value: 1200000, icon: Heart },
];

const HomePage: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative py-12 md:py-20 hero-bg rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10" />

        <div className="relative max-w-4xl mx-auto text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 text-purple-300 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Discover the World of Music
            </span>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Your Gateway to{' '}
              <span className="neon-text">Global Music</span>{' '}
              Discovery
            </h1>

            <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Explore millions of tracks, learn production techniques, and access AI-powered tools
              to enhance your music journey.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/discover" className="btn-primary flex items-center gap-2 text-lg px-8 py-4">
                <Play className="w-5 h-5" />
                Start Exploring
              </Link>
              <Link
                to="/ai-tools"
                className="btn-secondary flex items-center gap-2 text-lg px-8 py-4"
              >
                <Cpu className="w-5 h-5" />
                AI Tools
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 mx-6"
        >
          <div className="glass-card rounded-2xl p-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <stat.icon className="w-6 h-6 mx-auto mb-2 text-purple-400" />
                  <div className="text-2xl md:text-3xl font-bold neon-text">
                    {formatNumber(stat.value)}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Trending Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Trending Now</h2>
              <p className="text-sm text-gray-400">Most popular tracks this week</p>
            </div>
          </div>
          <Link
            to="/trending"
            className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockTrending.map((music, index) => (
            <MusicCard key={music._id} music={music} index={index} />
          ))}
        </div>
      </section>

      {/* Latest Releases */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Latest Releases</h2>
              <p className="text-sm text-gray-400">Fresh music just dropped</p>
            </div>
          </div>
          <Link
            to="/discover?sort=newest"
            className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockLatest.map((music, index) => (
            <MusicCard key={music._id} music={music} index={index} />
          ))}
        </div>
      </section>

      {/* Genres Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
              <Music2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Explore Genres</h2>
              <p className="text-sm text-gray-400">Discover music by category</p>
            </div>
          </div>
          <Link
            to="/genres"
            className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
          >
            All Genres
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {mockGenres.map((genre, idx) => (
            <motion.div
              key={genre._id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
            >
              <Link
                to={`/discover?genre=${genre._id}`}
                className="block glass-card rounded-xl p-4 text-center group"
                style={{
                  borderColor: `${genre.color}30`,
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${genre.color}20` }}
                >
                  <Music2 className="w-6 h-6" style={{ color: genre.color }} />
                </div>
                <h3 className="font-semibold mb-1" style={{ color: genre.color }}>
                  {genre.name}
                </h3>
                <p className="text-xs text-gray-400">
                  {formatNumber(genre.trackCount || 0)} tracks
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4">Everything You Need</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            MusicVerse brings together discovery, learning, and creation tools in one platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 group"
            >
              <div
                className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${feature.color}20` }}
              >
                <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="glass-card rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-cyan-500/10" />

        <div className="relative">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Music Journey?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Join thousands of music lovers and creators. Discover new tracks, learn production
            techniques, and create amazing music with AI-powered tools.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="btn-primary text-lg px-8 py-4">
              Create Free Account
            </Link>
            <Link to="/about" className="btn-secondary text-lg px-8 py-4">
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
