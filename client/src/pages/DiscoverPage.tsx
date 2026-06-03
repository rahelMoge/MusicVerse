import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, ChevronLeft, ChevronRight } from 'lucide-react';
import MusicCard from '../components/music/MusicCard';
import FilterBar from '../components/music/FilterBar';
import { MusicCardSkeleton } from '../components/common/Skeleton';
import { Music, Genre, MusicFilters } from '../types';
import { useFavorite } from '../assets/hooks/useFavorite';

// Mock data
const mockMusic: Music[] = [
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
  {
    _id: '9',
    title: 'Ojuelegba',
    artist: { _id: 'a1', name: 'Wizkid', image: '', country: 'Nigeria', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g1', name: 'Afrobeats', color: '#FFE66D' },
    country: 'Nigeria',
    releaseDate: '2023-12-10',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
    views: 890000,
    likes: 67000,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '10',
    title: 'Flowers',
    artist: { _id: 'a8', name: 'Miley Cyrus', image: '', country: 'United States', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g4', name: 'Pop', color: '#FF69B4' },
    country: 'United States',
    releaseDate: '2024-01-05',
    thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400',
    views: 2100000,
    likes: 165000,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '11',
    title: 'Rich Flex',
    artist: { _id: 'a9', name: 'Drake', image: '', country: 'Canada', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g5', name: 'Hip-Hop', color: '#FF6B6B' },
    country: 'Canada',
    releaseDate: '2024-02-15',
    thumbnail: 'https://images.unsplash.com/photo-1485579149621-3123dd979885?w=400',
    views: 1750000,
    likes: 142000,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
  {
    _id: '12',
    title: 'Anti-Hero',
    artist: { _id: 'a10', name: 'Taylor Swift', image: '', country: 'United States', genres: [], isVerified: true, createdAt: '' },
    genre: { _id: 'g4', name: 'Pop', color: '#FF69B4' },
    country: 'United States',
    releaseDate: '2024-01-28',
    thumbnail: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400',
    views: 3500000,
    likes: 285000,
    isActive: true,
    youtubeLink: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    createdAt: '',
  },
];

const mockGenres: Genre[] = [
  { _id: 'g1', name: 'Afrobeats', color: '#FFE66D' },
  { _id: 'g2', name: 'Amapiano', color: '#06B6D4' },
  { _id: 'g3', name: 'R&B', color: '#4ECDC4' },
  { _id: 'g4', name: 'Pop', color: '#FF69B4' },
  { _id: 'g5', name: 'Hip-Hop', color: '#FF6B6B' },
  { _id: 'g6', name: 'Electronic', color: '#00D9FF' },
  { _id: 'g7', name: 'Jazz', color: '#F59E0B' },
];

const mockCountries = ['Nigeria', 'United States', 'South Africa', 'Canada', 'United Kingdom', 'Ghana', 'Jamaica'];
const mockYears = ['2024', '2023', '2022', '2021', '2020'];

const DiscoverPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [music, setMusic] = useState<Music[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(3);
  
  const { isFavorite, toggleFavorite } = useFavorite();

  const [filters, setFilters] = useState<MusicFilters>({
    genre: searchParams.get('genre') || undefined,
    country: searchParams.get('country') || undefined,
    year: searchParams.get('year') || undefined,
    sort: (searchParams.get('sort') as MusicFilters['sort']) || undefined,
    search: searchParams.get('search') || undefined,
  });

  useEffect(() => {
    // Simulate API call
    setIsLoading(true);
    const timer = setTimeout(() => {
      // Filter mock data based on filters
      let filtered = [...mockMusic];
      
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filtered = filtered.filter(
          (m) =>
            m.title.toLowerCase().includes(searchLower) ||
            (typeof m.artist === 'object' && m.artist.name.toLowerCase().includes(searchLower))
        );
      }
      
      if (filters.genre) {
        filtered = filtered.filter((m) => m.genre._id === filters.genre);
      }
      
      if (filters.country) {
        filtered = filtered.filter((m) => m.country === filters.country);
      }
      
      if (filters.year) {
        filtered = filtered.filter((m) => m.releaseDate.startsWith(filters.year!));
      }
      
      if (filters.sort) {
        switch (filters.sort) {
          case 'newest':
            filtered.sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
            break;
          case 'oldest':
            filtered.sort((a, b) => new Date(a.releaseDate).getTime() - new Date(b.releaseDate).getTime());
            break;
          case 'popular':
            filtered.sort((a, b) => b.views - a.views);
            break;
          case 'trending':
            filtered = filtered.filter((m) => m.isTrending).concat(filtered.filter((m) => !m.isTrending));
            break;
        }
      }
      
      setMusic(filtered);
      setTotalPages(Math.ceil(filtered.length / 12));
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [filters]);

  const handleFilterChange = (newFilters: MusicFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
    
    // Update URL params
    const params = new URLSearchParams();
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    setSearchParams(params);
  };

  const handleClearFilters = () => {
    setFilters({});
    setSearchParams({});
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
          <Compass className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Discover</h1>
          <p className="text-gray-400">Explore music from around the world</p>
        </div>
      </div>

      {/* Filters */}
      <FilterBar
        filters={filters}
        genres={mockGenres}
        countries={mockCountries}
        years={mockYears}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
      />

      {/* Results Count */}
      {!isLoading && (
        <div className="mb-4 text-sm text-gray-400">
          Showing {music.length} results
          {filters.search && ` for "${filters.search}"`}
        </div>
      )}

      {/* Music Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <MusicCardSkeleton key={i} />
          ))}
        </div>
      ) : music.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {music.map((track, index) => (
            <MusicCard
              key={track._id}
              music={track}
              index={index}
              isFavorite={isFavorite(track._id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </motion.div>
      ) : (
        <div className="text-center py-16">
          <Compass className="w-16 h-16 mx-auto mb-4 text-gray-600" />
          <h3 className="text-xl font-semibold mb-2">No music found</h3>
          <p className="text-gray-400">Try adjusting your filters or search terms</p>
        </div>
      )}

      {/* Pagination */}
      {!isLoading && music.length > 0 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                currentPage === i + 1
                  ? 'bg-purple-500 text-white'
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              {i + 1}
            </button>
          ))}
          
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default DiscoverPage;
