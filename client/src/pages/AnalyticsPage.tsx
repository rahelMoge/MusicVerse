import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  Music2,
  Users,
  Globe,
  Eye,
  Calendar,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { formatNumber } from '../utils/formatters';

const genreData = [
  { name: 'Afrobeats', tracks: 1250, views: 450000000, color: '#FFE66D' },
  { name: 'Hip-Hop', tracks: 2100, views: 680000000, color: '#FF6B6B' },
  { name: 'R&B', tracks: 980, views: 320000000, color: '#4ECDC4' },
  { name: 'Pop', tracks: 1650, views: 520000000, color: '#FF69B4' },
  { name: 'Electronic', tracks: 720, views: 180000000, color: '#00D9FF' },
  { name: 'Jazz', tracks: 450, views: 85000000, color: '#F59E0B' },
];

const countryData = [
  { country: 'Nigeria', tracks: 3200, views: 850000000, flag: '🇳🇬' },
  { country: 'United States', tracks: 4500, views: 1200000000, flag: '🇺🇸' },
  { country: 'South Africa', tracks: 1800, views: 420000000, flag: '🇿🇦' },
  { country: 'United Kingdom', tracks: 2200, views: 580000000, flag: '🇬🇧' },
  { country: 'Canada', tracks: 1500, views: 380000000, flag: '🇨🇦' },
  { country: 'Ghana', tracks: 950, views: 180000000, flag: '🇬🇭' },
];

const monthlyTrend = [
  { month: 'Jan', releases: 120, views: 45000000 },
  { month: 'Feb', releases: 135, views: 52000000 },
  { month: 'Mar', releases: 180, views: 78000000 },
  { month: 'Apr', releases: 165, views: 68000000 },
  { month: 'May', releases: 210, views: 95000000 },
  { month: 'Jun', releases: 195, views: 88000000 },
  { month: 'Jul', releases: 230, views: 110000000 },
  { month: 'Aug', releases: 245, views: 125000000 },
  { month: 'Sep', releases: 220, views: 105000000 },
  { month: 'Oct', releases: 260, views: 135000000 },
  { month: 'Nov', releases: 275, views: 145000000 },
  { month: 'Dec', releases: 290, views: 160000000 },
];

const stats = [
  { label: 'Total Tracks', value: 15420, icon: Music2, color: '#8B5CF6', change: '+12%' },
  { label: 'Total Views', value: 4800000000, icon: Eye, color: '#06B6D4', change: '+28%' },
  { label: 'Artists', value: 2580, icon: Users, color: '#F472B6', change: '+8%' },
  { label: 'Countries', value: 85, icon: Globe, color: '#10B981', change: '+3%' },
];

const AnalyticsPage: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState('2024');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Analytics</h1>
            <p className="text-gray-400">Platform-wide music statistics</p>
          </div>
        </div>

        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-purple-500/50"
        >
          <option value="2024" className="bg-gray-900">2024</option>
          <option value="2023" className="bg-gray-900">2023</option>
          <option value="2022" className="bg-gray-900">2022</option>
        </select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="stat-card"
          >
            <div
              className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center"
              style={{ backgroundColor: `${stat.color}20` }}
            >
              <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
            </div>
            <div className="text-3xl font-bold mb-1">
              {formatNumber(stat.value)}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">{stat.label}</span>
              <span className="text-green-400 text-sm font-medium">{stat.change}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Genre Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="chart-container"
        >
          <h3 className="text-lg font-semibold mb-4">Top Genres by Tracks</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={genreData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#1F1F2E" />
              <XAxis type="number" stroke="#6B7280" />
              <YAxis dataKey="name" type="category" stroke="#6B7280" width={80} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F1F2E',
                  border: '1px solid #3B3B4F',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="tracks" radius={[0, 4, 4, 0]}>
                {genreData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Genre Views Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="chart-container"
        >
          <h3 className="text-lg font-semibold mb-4">Views by Genre</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={genreData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                innerRadius={60}
                dataKey="views"
                nameKey="name"
                label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {genreData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F1F2E',
                  border: '1px solid #3B3B4F',
                  borderRadius: '8px',
                }}
                formatter={(value) => formatNumber(Number(value))}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Monthly Trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="chart-container"
      >
        <h3 className="text-lg font-semibold mb-4">Monthly Release Trend</h3>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={monthlyTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1F1F2E" />
            <XAxis dataKey="month" stroke="#6B7280" />
            <YAxis yAxisId="left" stroke="#8B5CF6" />
            <YAxis yAxisId="right" orientation="right" stroke="#06B6D4" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1F1F2E',
                border: '1px solid #3B3B4F',
                borderRadius: '8px',
              }}
              formatter={(value, name) => [
                name === 'releases' ? String(value) : formatNumber(Number(value)),
                name === 'releases' ? 'Releases' : 'Views',
              ]}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="releases"
              stroke="#8B5CF6"
              strokeWidth={2}
              dot={{ fill: '#8B5CF6' }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="views"
              stroke="#06B6D4"
              strokeWidth={2}
              dot={{ fill: '#06B6D4' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Top Countries */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        className="glass-card rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold mb-6">Top Countries</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {countryData.map((country, index) => (
            <div
              key={country.country}
              className="flex items-center gap-4 p-4 bg-white/5 rounded-xl"
            >
              <span className="text-3xl">{country.flag}</span>
              <div className="flex-1">
                <h4 className="font-semibold">{country.country}</h4>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span>{formatNumber(country.tracks)} tracks</span>
                  <span>{formatNumber(country.views)} views</span>
                </div>
              </div>
              <div className="text-2xl font-bold text-purple-400">
                #{index + 1}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Quick Insights */}
      <div className="grid md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-green-400" />
            <h4 className="font-semibold">Fastest Growing</h4>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Amapiano</span>
              <span className="text-green-400">+156%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Afrobeats</span>
              <span className="text-green-400">+89%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">K-Pop</span>
              <span className="text-green-400">+67%</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.7 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Music2 className="w-5 h-5 text-purple-400" />
            <h4 className="font-semibold">Peak Release Day</h4>
          </div>
          <div className="text-center py-4">
            <div className="text-4xl font-bold neon-text">Friday</div>
            <p className="text-gray-400 mt-2">Most releases happen on Fridays</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.8 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-cyan-400" />
            <h4 className="font-semibold">Best Month</h4>
          </div>
          <div className="text-center py-4">
            <div className="text-4xl font-bold neon-text">December</div>
            <p className="text-gray-400 mt-2">Highest engagement this year</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
