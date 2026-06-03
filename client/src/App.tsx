import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Layouts
import MainLayout from './layout/MainLayout';

// Pages
import HomePage from './pages/HomePage';
import DiscoverPage from './pages/DiscoverPage';
import GenresPage from './pages/GenresPage';
import TrendingPage from './pages/TrendingPage';
import ArtistsPage from './pages/ArtistsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ProductionInsightsPage from './pages/ProductionInsightsPage';
import AIToolsPage from './pages/AIToolsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

// Components
import ProtectedRoute from './components/common/ProtectedRoute';

const App: React.FC = () => {
  return (
    <Routes>
      {/* Auth Routes (No Layout) */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Main Layout Routes */}
      <Route path="/" element={<MainLayout />}>
        {/* Public Routes */}
        <Route index element={<HomePage />} />
        <Route path="discover" element={<DiscoverPage />} />
        <Route path="genres" element={<GenresPage />} />
        <Route path="trending" element={<TrendingPage />} />
        <Route path="artists" element={<ArtistsPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="production-insights" element={<ProductionInsightsPage />} />
        <Route path="ai-tools" element={<AIToolsPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />

        {/* Protected Routes */}
        <Route
          path="dashboard"
          element={
            <ProtectedRoute>
              <DashboardPlaceholder />
            </ProtectedRoute>
          }
        />
        <Route
          path="favorites"
          element={
            <ProtectedRoute>
              <FavoritesPlaceholder />
            </ProtectedRoute>
          }
        />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

// Placeholder components
const DashboardPlaceholder: React.FC = () => (
  <div className="text-center py-20">
    <h1 className="text-3xl font-bold mb-4">User Dashboard</h1>
    <p className="text-gray-400">Coming soon! Manage your profile and preferences here.</p>
  </div>
);

const FavoritesPlaceholder: React.FC = () => (
  <div className="text-center py-20">
    <h1 className="text-3xl font-bold mb-4">Your Favorites</h1>
    <p className="text-gray-400">Your saved tracks will appear here.</p>
  </div>
);

const NotFoundPage: React.FC = () => (
  <div className="text-center py-20">
    <h1 className="text-6xl font-bold neon-text mb-4">404</h1>
    <p className="text-xl text-gray-400 mb-6">Page not found</p>
    <a href="/" className="btn-primary inline-block">
      Go Home
    </a>
  </div>
);

export default App;
