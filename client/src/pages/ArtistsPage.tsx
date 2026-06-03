import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mic2, Search, CheckCircle } from 'lucide-react';
import { formatNumber, getCountryFlagByName } from '../utils/formatters';

const mockArtists = [
  {
    _id: 'a1',
    name: 'Wizkid',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300',
    country: 'Nigeria',
    genres: ['Afrobeats', 'R&B'],
    isVerified: true,
    stats: { totalTracks: 85, totalViews: 450000000, monthlyListeners: 45000000 },
  },
  {
    _id: 'a2',
    name: 'Burna Boy',
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300',
    country: 'Nigeria',
    genres: ['Afrobeats', 'Afrofusion'],
    isVerified: true,
    stats: { totalTracks: 120, totalViews: 380000000, monthlyListeners: 38000000 },
  },
  {
    _id: 'a3',
    name: 'Rema',
    image: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300',
    country: 'Nigeria',
    genres: ['Afrobeats', 'Afropop'],
    isVerified: true,
    stats: { totalTracks: 45, totalViews: 520000000, monthlyListeners: 52000000 },
  },
  {
    _id: 'a4',
    name: 'Tyla',
    image: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=300',
    country: 'South Africa',
    genres: ['Amapiano', 'R&B'],
    isVerified: true,
    stats: { totalTracks: 25, totalViews: 280000000, monthlyListeners: 35000000 },
  },
  {
    _id: 'a5',
    name: 'Davido',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300',
    country: 'Nigeria',
    genres: ['Afrobeats', 'Pop'],
    isVerified: true,
    stats: { totalTracks: 95, totalViews: 420000000, monthlyListeners: 42000000 },
  },
  {
    _id: 'a6',
    name: 'SZA',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300',
    country: 'United States',
    genres: ['R&B', 'Soul'],
    isVerified: true,
    stats: { totalTracks: 60, totalViews: 350000000, monthlyListeners: 55000000 },
  },
  {
    _id: 'a7',
    name: 'Drake',
    image: 'https://images.unsplash.com/photo-1485579149621-3123dd979885?w=300',
    country: 'Canada',
    genres: ['Hip-Hop', 'R&B'],
    isVerified: true,
    stats: { totalTracks: 180, totalViews: 850000000, monthlyListeners: 85000000 },
  },
  {
    _id: 'a8',
    name: 'Taylor Swift',
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=300',
    country: 'United States',
    genres: ['Pop', 'Country'],
    isVerified: true,
    stats: { totalTracks: 200, totalViews: 920000000, monthlyListeners: 92000000 },
  },
  {
    _id: 'a9',
    name: 'Asake',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300',
    country: 'Nigeria',
    genres: ['Afrobeats', 'Amapiano'],
    isVerified: true,
    stats: { totalTracks: 35, totalViews: 180000000, monthlyListeners: 28000000 },
  },
  {
    _id: 'a10',
    name: 'Ayra Starr',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=300',
    country: 'Nigeria',
    genres: ['Afrobeats', 'R&B'],
    isVerified: true,
    stats: { totalTracks: 30, totalViews: 150000000, monthlyListeners: 22000000 },
  },
  {
    _id: 'a11',
    name: 'Black Coffee',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300',
    country: 'South Africa',
    genres: ['House', 'Amapiano'],
    isVerified: true,
    stats: { totalTracks: 75, totalViews: 120000000, monthlyListeners: 15000000 },
  },
  {
    _id: 'a12',
    name: 'Kendrick Lamar',
    image: 'https://images.unsplash.com/photo-1504898770365-14faca6a7320?w=300',
    country: 'United States',
    genres: ['Hip-Hop', 'Rap'],
    isVerified: true,
    stats: { totalTracks: 85, totalViews: 650000000, monthlyListeners: 65000000 },
  },
];

const ArtistsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('');

  const allGenres = Array.from(
    new Set(mockArtists.flatMap((a) => a.genres))
  ).sort();

  const filteredArtists = mockArtists.filter((artist) => {
    const matchesSearch =
      !searchQuery ||
      artist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artist.country.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesGenre =
      !selectedGenre || artist.genres.includes(selectedGenre);
    
    return matchesSearch && matchesGenre;
  });

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center">
          <Mic2 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Artists</h1>
          <p className="text-gray-400">Discover talented artists from around the world</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="glass-card rounded-xl p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search artists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500/50"
            />
          </div>
          
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500/50 cursor-pointer"
          >
            <option value="">All Genres</option>
            {allGenres.map((genre) => (
              <option key={genre} value={genre} className="bg-gray-900">
                {genre}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-sm text-gray-400 mb-6">
        Showing {filteredArtists.length} artists
      </p>

      {/* Artists Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredArtists.map((artist, index) => (
          <motion.div
            key={artist._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <Link
              to={`/artists/${artist._id}`}
              className="block glass-card rounded-2xl p-6 text-center group"
            >
              {/* Avatar */}
              <div className="relative w-28 h-28 mx-auto mb-4">
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="w-full h-full rounded-full object-cover border-2 border-white/10 group-hover:border-purple-500/50 transition-colors"
                />
                {artist.isVerified && (
                  <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center border-2 border-gray-900">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>

              {/* Name */}
              <h3 className="text-lg font-bold mb-1 group-hover:text-purple-400 transition-colors">
                {artist.name}
              </h3>

              {/* Country */}
              <p className="text-sm text-gray-400 mb-3 flex items-center justify-center gap-1">
                {getCountryFlagByName(artist.country)} {artist.country}
              </p>

              {/* Genres */}
              <div className="flex flex-wrap justify-center gap-1 mb-4">
                {artist.genres.slice(0, 2).map((genre) => (
                  <span
                    key={genre}
                    className="px-2 py-0.5 rounded-full text-xs bg-white/5 text-gray-400"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/5">
                <div>
                  <div className="text-sm font-semibold text-white">
                    {artist.stats.totalTracks}
                  </div>
                  <div className="text-xs text-gray-500">Tracks</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {formatNumber(artist.stats.totalViews)}
                  </div>
                  <div className="text-xs text-gray-500">Views</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {formatNumber(artist.stats.monthlyListeners)}
                  </div>
                  <div className="text-xs text-gray-500">Monthly</div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {filteredArtists.length === 0 && (
        <div className="text-center py-16">
          <Mic2 className="w-16 h-16 mx-auto mb-4 text-gray-600" />
          <h3 className="text-xl font-semibold mb-2">No artists found</h3>
          <p className="text-gray-400">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
};

export default ArtistsPage;
