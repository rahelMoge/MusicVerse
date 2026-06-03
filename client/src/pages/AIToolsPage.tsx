import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cpu,
  Star,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Check,
  X,
  Zap,
  Music2,
  Mic2,
  Headphones,
  Wand2,
} from 'lucide-react';
import { AITool } from '../types';

const aiTools: AITool[] = [
  {
    id: 'landr',
    name: 'LANDR',
    category: 'Mastering',
    description: 'AI-powered audio mastering service that delivers professional-quality masters in minutes.',
    features: ['Instant mastering', 'Genre-specific processing', 'Stem separation', 'Distribution'],
    pricing: 'From $9/month',
    rating: 4.5,
    reviews: 12500,
    logo: '🎛️',
    url: 'https://landr.com',
    strengths: ['Fast turnaround', 'Affordable', 'Easy to use', 'Good for beginners'],
    limitations: ['Less control than manual', 'May not suit all genres', 'Requires good mix'],
  },
  {
    id: 'bandlab',
    name: 'BandLab',
    category: 'DAW',
    description: 'Free online DAW with AI-powered features for music creation, collaboration, and sharing.',
    features: ['Free DAW', 'AI mastering', 'Collaboration tools', 'Mobile app', 'Social features'],
    pricing: 'Free',
    rating: 4.3,
    reviews: 45000,
    logo: '🎹',
    url: 'https://bandlab.com',
    strengths: ['Completely free', 'Cross-platform', 'Great for collaboration', 'Active community'],
    limitations: ['Limited compared to pro DAWs', 'Internet required', 'Storage limits'],
  },
  {
    id: 'suno',
    name: 'Suno',
    category: 'Composition',
    description: 'AI music generator that creates full songs from text prompts, including vocals and instruments.',
    features: ['Text-to-music', 'Vocal generation', 'Multiple genres', 'Custom lyrics'],
    pricing: 'Free tier available',
    rating: 4.7,
    reviews: 28000,
    logo: '🎵',
    url: 'https://suno.ai',
    strengths: ['Revolutionary technology', 'Impressive results', 'Easy to use', 'Fast generation'],
    limitations: ['Copyright concerns', 'Inconsistent quality', 'Limited control'],
  },
  {
    id: 'udio',
    name: 'Udio',
    category: 'Composition',
    description: 'AI music creation platform that generates high-quality songs from text descriptions.',
    features: ['Text-to-music', 'High-quality output', 'Genre variety', 'Vocal synthesis'],
    pricing: 'Free tier available',
    rating: 4.6,
    reviews: 18000,
    logo: '🎶',
    url: 'https://udio.com',
    strengths: ['High audio quality', 'Natural vocals', 'Creative freedom', 'User-friendly'],
    limitations: ['Waiting queues', 'Requires credits', 'Beta stage'],
  },
  {
    id: 'izotope-ozone',
    name: 'iZotope Ozone',
    category: 'Mastering',
    description: 'Industry-standard mastering suite with AI-powered Master Assistant for intelligent processing.',
    features: ['Master Assistant AI', 'Pro mastering tools', 'Reference matching', 'Tonal Balance'],
    pricing: '$199 (one-time)',
    rating: 4.8,
    reviews: 35000,
    logo: '🔊',
    url: 'https://izotope.com/ozone',
    strengths: ['Professional quality', 'Deep control', 'Industry standard', 'AI + manual'],
    limitations: ['Expensive', 'Learning curve', 'CPU intensive'],
  },
  {
    id: 'splice',
    name: 'Splice',
    category: 'Samples',
    description: 'AI-powered sample discovery and plugin rental platform with millions of royalty-free sounds.',
    features: ['AI sample search', 'Plugin rent-to-own', 'Sample packs', 'Collaboration'],
    pricing: '$9.99/month',
    rating: 4.6,
    reviews: 52000,
    logo: '🎼',
    url: 'https://splice.com',
    strengths: ['Huge library', 'Royalty-free', 'Plugin rent-to-own', 'AI recommendations'],
    limitations: ['Subscription model', 'Can be overwhelming', 'Quality varies'],
  },
  {
    id: 'mubert',
    name: 'Mubert',
    category: 'Background Music',
    description: 'AI-generated royalty-free music for videos, podcasts, and apps. Generates endless streams.',
    features: ['Infinite generation', 'API access', 'Commercial license', 'Mood/genre control'],
    pricing: 'From $14/month',
    rating: 4.2,
    reviews: 8500,
    logo: '🎧',
    url: 'https://mubert.com',
    strengths: ['Always unique', 'Commercial use', 'API available', 'Fast generation'],
    limitations: ['Less musical', 'Generic sound', 'Limited customization'],
  },
  {
    id: 'aiva',
    name: 'AIVA',
    category: 'Composition',
    description: 'AI composer that creates emotional soundtrack music for films, games, and commercials.',
    features: ['Emotional AI', 'Orchestral focus', 'Style presets', 'MIDI export'],
    pricing: 'From $11/month',
    rating: 4.4,
    reviews: 6200,
    logo: '🎻',
    url: 'https://aiva.ai',
    strengths: ['Great for soundtracks', 'Emotional depth', 'Professional output', 'MIDI editing'],
    limitations: ['Orchestral focus', 'Less pop/electronic', 'Learning curve'],
  },
  {
    id: 'moises',
    name: 'Moises',
    category: 'Stems',
    description: 'AI-powered stem separation and music practice tool. Isolate vocals, drums, bass, and more.',
    features: ['Stem separation', 'Pitch/tempo control', 'Chord detection', 'Practice tools'],
    pricing: 'From $3.99/month',
    rating: 4.5,
    reviews: 42000,
    logo: '🎤',
    url: 'https://moises.ai',
    strengths: ['Great separation quality', 'Practice features', 'Mobile app', 'Affordable'],
    limitations: ['Quality varies by source', 'Limited free tier', 'Processing time'],
  },
  {
    id: 'lalal-ai',
    name: 'LALAL.AI',
    category: 'Stems',
    description: 'High-quality AI stem separation service for extracting vocals, instruments, and drums.',
    features: ['8-stem separation', 'High quality', 'Batch processing', 'API access'],
    pricing: 'From $15',
    rating: 4.6,
    reviews: 15000,
    logo: '🔀',
    url: 'https://lalal.ai',
    strengths: ['Best-in-class quality', 'Multiple stems', 'Fast processing', 'Pay-per-use'],
    limitations: ['Can be expensive', 'No subscription option', 'Limited features'],
  },
  {
    id: 'amper-music',
    name: 'Soundraw',
    category: 'Background Music',
    description: 'AI music generator for content creators. Customize length, mood, and instruments.',
    features: ['Customizable output', 'Commercial license', 'Endless variations', 'Easy editing'],
    pricing: 'From $16.99/month',
    rating: 4.3,
    reviews: 9800,
    logo: '🎬',
    url: 'https://soundraw.io',
    strengths: ['Great for content', 'Easy customization', 'Good variety', 'Professional quality'],
    limitations: ['Subscription required', 'Limited genres', 'Can sound generic'],
  },
  {
    id: 'tuneflow',
    name: 'TuneFlow',
    category: 'DAW',
    description: 'AI-native DAW with built-in AI composition, vocal cloning, and intelligent tools.',
    features: ['AI composition', 'Voice cloning', 'Lyric generation', 'Modern interface'],
    pricing: 'Free with Pro option',
    rating: 4.1,
    reviews: 5200,
    logo: '🎹',
    url: 'https://tuneflow.com',
    strengths: ['AI-first design', 'Modern UI', 'Free tier', 'Innovative features'],
    limitations: ['Newer platform', 'Limited community', 'Still developing'],
  },
];

const categories = ['All', 'Mastering', 'Composition', 'DAW', 'Stems', 'Samples', 'Background Music'];

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Mastering':
      return <Headphones className="w-4 h-4" />;
    case 'Composition':
      return <Music2 className="w-4 h-4" />;
    case 'DAW':
      return <Zap className="w-4 h-4" />;
    case 'Stems':
      return <Wand2 className="w-4 h-4" />;
    case 'Samples':
      return <Mic2 className="w-4 h-4" />;
    default:
      return <Music2 className="w-4 h-4" />;
  }
};

const AIToolsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedTool, setExpandedTool] = useState<string | null>(null);

  const filteredTools = selectedCategory === 'All'
    ? aiTools
    : aiTools.filter((tool) => tool.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
          <Cpu className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">AI Tools</h1>
          <p className="text-gray-400">Cutting-edge AI tools for music creation</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${
              selectedCategory === category
                ? 'bg-green-500 text-white'
                : 'bg-white/5 hover:bg-white/10 text-gray-300'
            }`}
          >
            {category !== 'All' && getCategoryIcon(category)}
            {category}
          </button>
        ))}
      </div>

      {/* Tools Count */}
      <p className="text-sm text-gray-400">
        Showing {filteredTools.length} tools
      </p>

      {/* Tools Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredTools.map((tool, index) => (
          <motion.div
            key={tool.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="glass-card rounded-2xl overflow-hidden"
          >
            {/* Main Content */}
            <div className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center text-3xl">
                  {tool.logo}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold">{tool.name}</h3>
                    <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs text-gray-400">
                      {tool.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm font-medium">{tool.rating}</span>
                    </div>
                    <span className="text-sm text-gray-500">
                      ({tool.reviews.toLocaleString()} reviews)
                    </span>
                  </div>
                </div>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <p className="text-gray-300 mt-4 text-sm leading-relaxed">
                {tool.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mt-4">
                {tool.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-2 py-1 rounded-full bg-green-500/10 text-green-400 text-xs"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Pricing */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                <span className="text-green-400 font-semibold">{tool.pricing}</span>
                <button
                  onClick={() => setExpandedTool(expandedTool === tool.id ? null : tool.id)}
                  className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {expandedTool === tool.id ? 'Less' : 'More'} details
                  {expandedTool === tool.id ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Expanded Details */}
            <AnimatePresence>
              {expandedTool === tool.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-white/5 overflow-hidden"
                >
                  <div className="p-6 grid md:grid-cols-2 gap-6 bg-white/[0.02]">
                    {/* Strengths */}
                    <div>
                      <h4 className="flex items-center gap-2 font-semibold mb-3 text-green-400">
                        <Check className="w-4 h-4" />
                        Strengths
                      </h4>
                      <ul className="space-y-2">
                        {tool.strengths.map((strength, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                            {strength}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Limitations */}
                    <div>
                      <h4 className="flex items-center gap-2 font-semibold mb-3 text-orange-400">
                        <X className="w-4 h-4" />
                        Limitations
                      </h4>
                      <ul className="space-y-2">
                        {tool.limitations.map((limitation, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                            {limitation}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="glass-card rounded-2xl p-8 text-center">
        <h3 className="text-2xl font-bold mb-3">Know an AI tool we're missing?</h3>
        <p className="text-gray-400 mb-6">
          Help us build the most comprehensive directory of AI music tools.
        </p>
        <button className="btn-secondary">
          Suggest a Tool
        </button>
      </div>
    </div>
  );
};

export default AIToolsPage;
