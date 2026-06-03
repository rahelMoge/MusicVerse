import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { Play, Heart, Eye, Calendar } from 'lucide-react';
import { Music } from '../../types';
import { openVideoModal } from '../../slices/uiSlice';
import { formatNumber, formatDate, getCountryFlagByName, getGenreColor, extractYouTubeId, getYouTubeThumbnail } from '../../utils/formatters';

interface MusicCardProps {
  music: Music;
  index?: number;
  isFavorite?: boolean;
  onToggleFavorite?: (musicId: string) => void;
}

const MusicCard: React.FC<MusicCardProps> = ({
  music,
  index = 0,
  isFavorite = false,
  onToggleFavorite,
}) => {
  const dispatch = useDispatch();
  
  const youtubeId = music.youtubeId || (music.youtubeLink ? extractYouTubeId(music.youtubeLink) : null);
  const thumbnail = music.thumbnail || (youtubeId ? getYouTubeThumbnail(youtubeId) : '/placeholder-music.jpg');
  const genreColor = music.genre?.color || getGenreColor(music.genre?.name || 'Other');

  const handlePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (music.youtubeLink || youtubeId) {
      dispatch(openVideoModal(music.youtubeLink || youtubeId || ''));
    }
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleFavorite?.(music._id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group glass-card rounded-2xl overflow-hidden"
    >
      <Link to={`/music/${music._id}`}>
        {/* Thumbnail */}
        <div className="relative aspect-square overflow-hidden">
          <img
            src={thumbnail}
            alt={music.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400';
            }}
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 music-card-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Play Button */}
          <button
            onClick={handlePlay}
            className="play-button absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
            <Play className="w-6 h-6 text-white fill-white ml-1" />
          </button>

          {/* Favorite Button */}
          <button
            onClick={handleFavorite}
            className="absolute top-3 right-3 p-2 rounded-full bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black/60"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isFavorite ? 'text-red-500 fill-red-500' : 'text-white'
              }`}
            />
          </button>

          {/* Genre Badge */}
          <div
            className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-sm"
            style={{
              backgroundColor: `${genreColor}30`,
              color: genreColor,
              border: `1px solid ${genreColor}50`,
            }}
          >
            {music.genre?.name || 'Music'}
          </div>

          {/* Trending Badge */}
          {music.isTrending && (
            <div className="absolute top-3 left-3 px-2 py-1 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-semibold">
              🔥 Trending
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-semibold text-white truncate group-hover:text-purple-400 transition-colors">
            {music.title}
          </h3>
          
          <p className="text-sm text-gray-400 mt-1 truncate">
            {typeof music.artist === 'object' ? music.artist.name : music.artist}
          </p>

          <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                {formatNumber(music.views || 0)}
              </span>
              <span className="flex items-center gap-1">
                <Heart className="w-3.5 h-3.5" />
                {formatNumber(music.likes || 0)}
              </span>
            </div>
            
            <span className="flex items-center gap-1">
              {getCountryFlagByName(music.country)} {music.country}
            </span>
          </div>

          <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
            <Calendar className="w-3.5 h-3.5" />
            {formatDate(music.releaseDate)}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default MusicCard;
