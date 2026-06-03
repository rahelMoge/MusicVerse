import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import {
  Home,
  Compass,
  TrendingUp,
  Music2,
  Mic2,
  BarChart3,
  Lightbulb,
  Cpu,
  Info,
  Mail,
  Sparkles,
} from 'lucide-react';
import { RootState } from '../../store/store';

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/discover', label: 'Discover', icon: Compass },
  { path: '/trending', label: 'Trending', icon: TrendingUp },
  { path: '/genres', label: 'Genres', icon: Music2 },
  { path: '/artists', label: 'Artists', icon: Mic2 },
];

const insightItems = [
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/production-insights', label: 'Production Guide', icon: Lightbulb },
  { path: '/ai-tools', label: 'AI Tools', icon: Cpu },
];

const moreItems = [
  { path: '/about', label: 'About', icon: Info },
  { path: '/contact', label: 'Contact', icon: Mail },
];

const genreQuickLinks = [
  { name: 'Hip-Hop', color: '#FF6B6B' },
  { name: 'R&B', color: '#4ECDC4' },
  { name: 'Afrobeats', color: '#FFE66D' },
  { name: 'Pop', color: '#FF69B4' },
  { name: 'Electronic', color: '#00D9FF' },
  { name: 'Jazz', color: '#F59E0B' },
];

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { sidebarOpen } = useSelector((state: RootState) => state.ui);

  const NavItem = ({ path, label, icon: Icon }: { path: string; label: string; icon: React.ComponentType<any> }) => {
    const isActive = location.pathname === path || (path !== '/' && location.pathname.startsWith(path));
    
    return (
      <NavLink
        to={path}
        className={`sidebar-link relative ${isActive ? 'active' : ''}`}
      >
        <Icon className="w-5 h-5 flex-shrink-0" />
        <span className="truncate">{label}</span>
        {isActive && (
          <motion.div
            layoutId="sidebar-indicator"
            className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gradient-to-b from-purple-500 to-cyan-500 rounded-r-full"
          />
        )}
      </NavLink>
    );
  };

  return (
    <motion.aside
      initial={false}
      animate={{
        width: sidebarOpen ? 256 : 0,
        opacity: sidebarOpen ? 1 : 0,
      }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`fixed left-0 top-16 h-[calc(100vh-4rem)] glass border-r border-white/5 z-40 overflow-hidden ${
        sidebarOpen ? 'w-64' : 'w-0'
      }`}
    >
      <div className="h-full overflow-y-auto hide-scrollbar py-4 px-3">
        {/* Main Navigation */}
        <div className="space-y-1">
          <p className="px-3 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Menu
          </p>
          {navItems.map((item) => (
            <NavItem key={item.path} {...item} />
          ))}
        </div>

        {/* Insights Section */}
        <div className="mt-8 space-y-1">
          <p className="px-3 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-purple-400" />
            Insights
          </p>
          {insightItems.map((item) => (
            <NavItem key={item.path} {...item} />
          ))}
        </div>

        {/* Genre Quick Links */}
        <div className="mt-8">
          <p className="px-3 mb-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Quick Genres
          </p>
          <div className="flex flex-wrap gap-2 px-3">
            {genreQuickLinks.map((genre) => (
              <NavLink
                key={genre.name}
                to={`/discover?genre=${encodeURIComponent(genre.name)}`}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:scale-105"
                style={{
                  backgroundColor: `${genre.color}20`,
                  color: genre.color,
                  border: `1px solid ${genre.color}40`,
                }}
              >
                {genre.name}
              </NavLink>
            ))}
          </div>
        </div>

        {/* More Links */}
        <div className="mt-8 space-y-1">
          <p className="px-3 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            More
          </p>
          {moreItems.map((item) => (
            <NavItem key={item.path} {...item} />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 px-3 py-4 border-t border-white/5">
          <p className="text-xs text-gray-500">
            © 2024 MusicVerse
          </p>
          <p className="text-xs text-gray-600 mt-1">
            Discover. Learn. Create.
          </p>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
