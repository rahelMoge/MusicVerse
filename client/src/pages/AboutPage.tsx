import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Music2,
  Globe,
  Users,
  Sparkles,
  BarChart3,
  Cpu,
  Heart,
  Mic2,
} from 'lucide-react';

const features = [
  {
    icon: Music2,
    title: 'Music Discovery',
    description: 'Explore millions of tracks from artists around the world across every genre imaginable.',
    color: '#8B5CF6',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Insights',
    description: 'Deep dive into music trends, streaming data, and production insights.',
    color: '#06B6D4',
  },
  {
    icon: Cpu,
    title: 'AI Tools',
    description: 'Access cutting-edge AI tools for music creation, mastering, and composition.',
    color: '#10B981',
  },
  {
    icon: Mic2,
    title: 'Artist Spotlight',
    description: 'Discover emerging and established artists with detailed profiles and discographies.',
    color: '#F472B6',
  },
];

const team = [
  { name: 'Alex Chen', role: 'Founder & CEO', emoji: '👨‍💻' },
  { name: 'Maya Johnson', role: 'Head of Product', emoji: '👩‍💼' },
  { name: 'David Okonkwo', role: 'Lead Engineer', emoji: '👨‍🔧' },
  { name: 'Sofia Rodriguez', role: 'Music Director', emoji: '👩‍🎤' },
];

const AboutPage: React.FC = () => {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="text-center py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 text-purple-300 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            About MusicVerse
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Connecting the World Through{' '}
            <span className="neon-text">Music</span>
          </h1>
          
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            MusicVerse is a next-generation platform designed to help music lovers discover,
            learn, and create. We believe music is a universal language that brings people together.
          </p>
        </motion.div>
      </section>

      {/* Mission */}
      <section className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10" />
        
        <div className="relative grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              We're on a mission to democratize music discovery and education. Whether you're
              a casual listener, aspiring producer, or industry professional, MusicVerse
              provides the tools and insights you need to explore the world of music.
            </p>
            <p className="text-gray-300 leading-relaxed">
              By combining cutting-edge technology with a passion for music, we're building
              a platform that celebrates diversity, fosters creativity, and connects
              artists with audiences worldwide.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="stat-card">
              <div className="text-3xl font-bold neon-text">15K+</div>
              <div className="text-gray-400">Tracks</div>
            </div>
            <div className="stat-card">
              <div className="text-3xl font-bold neon-text">2.5K+</div>
              <div className="text-gray-400">Artists</div>
            </div>
            <div className="stat-card">
              <div className="text-3xl font-bold neon-text">85+</div>
              <div className="text-gray-400">Countries</div>
            </div>
            <div className="stat-card">
              <div className="text-3xl font-bold neon-text">1M+</div>
              <div className="text-gray-400">Users</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4">What We Offer</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Everything you need to explore, learn, and create music in one place.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 group"
            >
              <div
                className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${feature.color}20` }}
              >
                <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4">Meet the Team</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Passionate individuals dedicated to revolutionizing music discovery.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center"
            >
              <div className="text-5xl mb-4">{member.emoji}</div>
              <h3 className="font-semibold">{member.name}</h3>
              <p className="text-sm text-gray-400">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="glass-card rounded-3xl p-8 md:p-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4">Our Values</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
              <Globe className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Global Diversity</h3>
            <p className="text-gray-400">
              We celebrate music from every corner of the world, embracing the rich
              tapestry of global sounds and cultures.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Community First</h3>
            <p className="text-gray-400">
              Our community of music lovers, creators, and enthusiasts is at the heart
              of everything we build.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-pink-500/20 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-pink-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Passion for Music</h3>
            <p className="text-gray-400">
              We're music lovers first, building tools we wish existed for ourselves
              and fellow enthusiasts.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-8">
        <h2 className="text-3xl font-bold mb-4">Ready to Join Us?</h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
          Start your musical journey today. Discover new tracks, learn production
          techniques, and connect with artists worldwide.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/register" className="btn-primary text-lg px-8 py-4">
            Get Started Free
          </Link>
          <Link to="/contact" className="btn-secondary text-lg px-8 py-4">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
