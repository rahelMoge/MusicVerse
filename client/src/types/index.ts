// User Types
export interface User {
  _id: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
  avatar?: string;
  createdAt: string;
  favorites?: string[];
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Music Types
export interface Music {
  _id: string;
  title: string;
  artist: Artist;
  genre: Genre;
  country: string;
  releaseDate: string;
  duration?: string;
  thumbnail: string;
  youtubeLink?: string;
  youtubeId?: string;
  spotifyLink?: string;
  description?: string;
  views: number;
  likes: number;
  isTrending?: boolean;
  isActive: boolean;
  credits?: ProductionCredits;
  analytics?: MusicAnalytics;
  productionInsights?: ProductionInsights;
  createdAt: string;
}

export interface ProductionCredits {
  producer: string[];
  arranger: string[];
  mixingEngineer: string;
  masteringEngineer: string;
  songwriter: string[];
  recordLabel: string;
  studio: string;
}

export interface MusicAnalytics {
  monthlyListeners: CountryListeners[];
  totalStreams: number;
  chartPositions: ChartPosition[];
}

export interface CountryListeners {
  country: string;
  listeners: number;
  percentage: number;
}

export interface ChartPosition {
  chart: string;
  position: number;
  peak: number;
}

export interface ProductionInsights {
  bpm: number;
  key: string;
  instruments: string[];
  techniques: string[];
  mixingTips: string[];
}

// Artist Types
export interface Artist {
  _id: string;
  name: string;
  image: string;
  country: string;
  bio?: string;
  genres: Genre[];
  isVerified: boolean;
  socialLinks?: {
    instagram?: string;
    twitter?: string;
    spotify?: string;
  };
  stats?: {
    totalTracks: number;
    totalViews: number;
    monthlyListeners: number;
  };
  createdAt: string;
}

// Genre Types
export interface Genre {
  _id: string;
  name: string;
  color: string;
  icon?: string;
  description?: string;
  trackCount?: number;
}

// Notification Types
export interface Notification {
  _id: string;
  user: string;
  type: 'new_release' | 'artist_update' | 'trending_alert' | 'system';
  title: string;
  message: string;
  link?: string;
  music?: Music;
  artist?: Artist;
  isRead: boolean;
  createdAt: string;
}

// Favorite Types
export interface Favorite {
  _id: string;
  user: string;
  music: Music;
  createdAt: string;
}

// AI Tool Types
export interface AITool {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  pricing: string;
  rating: number;
  reviews: number;
  logo: string;
  url: string;
  strengths: string[];
  limitations: string[];
}

// Analytics Types
export interface PlatformAnalytics {
  totalTracks: number;
  totalViews: number;
  totalArtists: number;
  totalGenres: number;
  topGenres: GenreStat[];
  topCountries: CountryStat[];
  monthlyTrend: MonthlyData[];
}

export interface GenreStat {
  genre: Genre;
  trackCount: number;
  totalViews: number;
  percentage: number;
}

export interface CountryStat {
  country: string;
  flag: string;
  trackCount: number;
  totalViews: number;
}

export interface MonthlyData {
  month: string;
  releases: number;
  views: number;
}

// Production Insights Types
export interface GenreProductionGuide {
  genre: string;
  bpmRange: [number, number];
  instruments: string[];
  techniques: string[];
  mixingTips: string[];
  famousProducers: string[];
  description: string;
}

// Filter Types
export interface MusicFilters {
  genre?: string;
  country?: string;
  year?: string;
  sort?: 'newest' | 'oldest' | 'popular' | 'trending';
  search?: string;
}

// Pagination
export interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

// API Response
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  pagination?: Pagination;
  message?: string;
}

// UI State
export interface UIState {
  darkMode: boolean;
  sidebarOpen: boolean;
  videoModalOpen: boolean;
  currentVideo: string | null;
  isLoading: boolean;
}
