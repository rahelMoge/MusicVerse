// Date formatting
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatYear = (dateString: string): string => {
  return new Date(dateString).getFullYear().toString();
};

export const formatRelativeTime = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 604800)}w ago`;
  return formatDate(dateString);
};

// Number formatting
export const formatNumber = (num: number): string => {
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(1).replace(/\.0$/, '') + 'B';
  }
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  }
  return num.toString();
};

export const formatNumberWithCommas = (num: number): string => {
  return num.toLocaleString('en-US');
};

// Duration formatting (seconds to mm:ss or hh:mm:ss)
export const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
};

// Country code to flag emoji
export const getCountryFlag = (countryCode: string): string => {
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
};

// Country name to flag (common countries)
const countryFlags: Record<string, string> = {
  'Nigeria': '🇳🇬',
  'United States': '🇺🇸',
  'USA': '🇺🇸',
  'United Kingdom': '🇬🇧',
  'UK': '🇬🇧',
  'Canada': '🇨🇦',
  'Jamaica': '🇯🇲',
  'South Africa': '🇿🇦',
  'Ghana': '🇬🇭',
  'Kenya': '🇰🇪',
  'France': '🇫🇷',
  'Germany': '🇩🇪',
  'Brazil': '🇧🇷',
  'Japan': '🇯🇵',
  'South Korea': '🇰🇷',
  'Korea': '🇰🇷',
  'India': '🇮🇳',
  'Australia': '🇦🇺',
  'Spain': '🇪🇸',
  'Italy': '🇮🇹',
  'Mexico': '🇲🇽',
  'Colombia': '🇨🇴',
  'Argentina': '🇦🇷',
  'Sweden': '🇸🇪',
  'Norway': '🇳🇴',
  'Netherlands': '🇳🇱',
  'Belgium': '🇧🇪',
  'Portugal': '🇵🇹',
  'Puerto Rico': '🇵🇷',
  'Trinidad and Tobago': '🇹🇹',
  'Tanzania': '🇹🇿',
  'Egypt': '🇪🇬',
  'Morocco': '🇲🇦',
  'Senegal': '🇸🇳',
  'Côte d\'Ivoire': '🇨🇮',
  'Ivory Coast': '🇨🇮',
  'Cameroon': '🇨🇲',
  'Angola': '🇦🇴',
  'Ethiopia': '🇪🇹',
  'Zambia': '🇿🇲',
  'Zimbabwe': '🇿🇼',
  'Uganda': '🇺🇬',
  'DR Congo': '🇨🇩',
  'Rwanda': '🇷🇼',
};

export const getCountryFlagByName = (countryName: string): string => {
  return countryFlags[countryName] || '🌍';
};

// Extract YouTube video ID
export const extractYouTubeId = (url: string): string | null => {
  if (!url) return null;
  
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s?]+)/,
    /^([a-zA-Z0-9_-]{11})$/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  
  return null;
};

// Generate YouTube thumbnail URL
export const getYouTubeThumbnail = (videoId: string, quality: 'default' | 'medium' | 'high' | 'max' = 'high'): string => {
  const qualityMap = {
    default: 'default',
    medium: 'mqdefault',
    high: 'hqdefault',
    max: 'maxresdefault',
  };
  return `https://img.youtube.com/vi/${videoId}/${qualityMap[quality]}.jpg`;
};

// Truncate text
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};

// Generate initials from name
export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

// Color utilities
export const hexToRgba = (hex: string, alpha: number = 1): string => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return `rgba(0, 0, 0, ${alpha})`;
  
  const r = parseInt(result[1], 16);
  const g = parseInt(result[2], 16);
  const b = parseInt(result[3], 16);
  
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

// Genre color mapping
export const genreColors: Record<string, string> = {
  'Hip-Hop': '#FF6B6B',
  'R&B': '#4ECDC4',
  'Afrobeats': '#FFE66D',
  'Pop': '#FF69B4',
  'Rock': '#8B5CF6',
  'Electronic': '#00D9FF',
  'EDM': '#00D9FF',
  'Jazz': '#F59E0B',
  'Soul': '#EC4899',
  'Reggae': '#22C55E',
  'Country': '#D97706',
  'Classical': '#6366F1',
  'Gospel': '#F472B6',
  'Amapiano': '#06B6D4',
  'Dancehall': '#84CC16',
  'Highlife': '#FBBF24',
  'Jùjú': '#A855F7',
  'Fuji': '#EF4444',
  'Afropop': '#10B981',
  'Alternative': '#64748B',
  'Indie': '#78716C',
  'Metal': '#1F2937',
  'Punk': '#DC2626',
  'Blues': '#3B82F6',
  'Folk': '#92400E',
  'Latin': '#F97316',
  'Trap': '#7C3AED',
  'Drill': '#374151',
  'Grime': '#6B7280',
  'House': '#06B6D4',
  'Techno': '#8B5CF6',
};

export const getGenreColor = (genreName: string): string => {
  return genreColors[genreName] || '#8B5CF6';
};
