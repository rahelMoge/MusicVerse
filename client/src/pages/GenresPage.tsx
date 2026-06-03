import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Music2, ArrowRight } from 'lucide-react';
import { formatNumber } from '../utils/formatters';

const genres = [
  { id: 'g1', name: 'Hip-Hop', color: '#FF6B6B', trackCount: 2100, description: 'Rhythmic music with rap vocals' },
  { id: 'g2', name: 'R&B', color: '#4ECDC4', trackCount: 980, description: 'Soulful rhythm and blues' },
  { id: 'g3', name: 'Afrobeats', color: '#FFE66D', trackCount: 1250, description: 'Modern African popular music' },
  { id: 'g4', name: 'Pop', color: '#FF69B4', trackCount: 1650, description: 'Commercial contemporary music' },
  { id: 'g5', name: 'Electronic', color: '#00D9FF', trackCount: 720, description: 'Electronic dance music' },
  { id: 'g6', name: 'Jazz', color: '#F59E0B', trackCount: 450, description: 'Improvised instrumental music' },
  { id: 'g7', name: 'Amapiano', color: '#06B6D4', trackCount: 580, description: 'South African house subgenre' },
  { id: 'g8', name: 'Soul', color: '#EC4899', trackCount: 420, description: 'Gospel-influenced African American music' },
  { id: 'g9', name: 'Reggae', color: '#22C55E', trackCount: 380, description: 'Jamaican music with offbeat rhythms' },
  { id: 'g10', name: 'Rock', color: '#8B5CF6', trackCount: 890, description: 'Guitar-driven popular music' },
  { id: 'g11', name: 'Latin', color: '#F97316', trackCount: 520, description: 'Latin American music styles' },
  { id: 'g12', name: 'Country', color: '#D97706', trackCount: 340, description: 'American rural folk music' },
];

const GenresPage: React.FC = () => {
  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
          <Music2 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Genres</h1>
          <p className="text-gray-400">Explore music by category</p>
        </div>
      </div>

      {/* Genres Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {genres.map((genre, index) => (
          <motion.div
            key={genre.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <Link
              to={`/discover?genre=${genre.id}`}
              className="block glass-card rounded-2xl p-6 group relative overflow-hidden"
            >
              {/* Background Gradient */}
              <div
                className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity"
                style={{
                  background: `linear-gradient(135deg, ${genre.color}, transparent)`,
                }}
              />

              <div className="relative">
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-xl mb-4 flex items-center justify-center transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${genre.color}20` }}
                >
                  <Music2 className="w-7 h-7" style={{ color: genre.color }} />
                </div>

                {/* Info */}
                <h3
                  className="text-xl font-bold mb-2 transition-colors"
                  style={{ color: genre.color }}
                >
                  {genre.name}
                </h3>
                
                <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                  {genre.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {formatNumber(genre.trackCount)} tracks
                  </span>
                  <div
                    className="flex items-center gap-1 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: genre.color }}
                  >
                    Explore
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Featured Genres Section */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Popular This Month</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {genres.slice(0, 3).map((genre) => (
            <Link
              key={genre.id}
              to={`/discover?genre=${genre.id}`}
              className="glass-card rounded-2xl p-8 relative overflow-hidden group"
            >
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  background: `linear-gradient(135deg, ${genre.color}40, transparent)`,
                }}
              />
              
              <div className="relative">
                <h3 className="text-2xl font-bold mb-2" style={{ color: genre.color }}>
                  {genre.name}
                </h3>
                <p className="text-gray-400 mb-4">{genre.description}</p>
                <div className="flex items-center gap-2">
                  <span className="badge badge-primary">
                    {formatNumber(genre.trackCount)} tracks
                  </span>
                  <span className="badge badge-success">Trending</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GenresPage;
