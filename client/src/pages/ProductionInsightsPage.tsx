import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lightbulb,
  Sliders,
  Volume2,
  Drum,
  Radio,
  Users,
} from 'lucide-react';

interface GenreGuide {
  id: string;
  name: string;
  color: string;
  bpmRange: [number, number];
  description: string;
  instruments: string[];
  techniques: string[];
  mixingTips: string[];
  famousProducers: string[];
  keyFeatures: string[];
}

const productionGuides: GenreGuide[] = [
  {
    id: 'hiphop',
    name: 'Hip-Hop',
    color: '#FF6B6B',
    bpmRange: [60, 100],
    description: 'Hip-hop production relies heavily on sampling, 808s, and hard-hitting drums. The genre emphasizes groove and rhythm with space for vocals.',
    instruments: ['808 Bass', 'Hi-hats (trap patterns)', 'Snare/Clap', 'Sampled loops', 'Synthesizers', 'Piano'],
    techniques: [
      'Sidechain compression on 808',
      'Layering kicks and 808s',
      'Hi-hat rolls and patterns',
      'Sample chopping and flipping',
      'Vocal processing with autotune',
      'Creating bounce with swing',
    ],
    mixingTips: [
      'Keep 808 mono and centered',
      'High-pass everything except bass and kick',
      'Use parallel compression on drums',
      'Create space for vocals in the mix',
      'Add saturation for warmth',
    ],
    famousProducers: ['Metro Boomin', 'Dr. Dre', 'J Dilla', 'Kanye West', 'Pharrell Williams', 'Timbaland'],
    keyFeatures: ['Heavy bass', 'Rhythmic vocal delivery', 'Sampled elements', 'Minimalist arrangements'],
  },
  {
    id: 'rnb',
    name: 'R&B',
    color: '#4ECDC4',
    bpmRange: [60, 90],
    description: 'R&B focuses on smooth melodies, soulful vocals, and groove. Modern R&B incorporates electronic elements while maintaining its emotional core.',
    instruments: ['Rhodes/Wurlitzer', 'Smooth bass', 'Subtle drums', 'Strings', 'Synth pads', 'Guitar'],
    techniques: [
      'Vocal layering and harmonies',
      'Chord extensions (7ths, 9ths)',
      'Subtle swing on drums',
      'Reverb for space and depth',
      'Gentle sidechain pumping',
      'Warm analog-style mixing',
    ],
    mixingTips: [
      'Prioritize vocal clarity',
      'Use warm EQ curves',
      'Add subtle saturation',
      'Create depth with reverb and delay',
      'Keep the low-end tight but warm',
    ],
    famousProducers: ['The Neptunes', 'Babyface', 'Darkchild', 'No I.D.', 'Pop Wansel', 'James Fauntleroy'],
    keyFeatures: ['Smooth vocals', 'Jazz-influenced chords', 'Groove-focused', 'Emotional delivery'],
  },
  {
    id: 'afrobeats',
    name: 'Afrobeats',
    color: '#FFE66D',
    bpmRange: [100, 128],
    description: 'Afrobeats combines West African rhythms with contemporary production. It features polyrhythmic percussion, log drums, and infectious grooves.',
    instruments: ['Log drum', 'Shekere', 'Conga', 'Talking drum', 'Guitar', 'Synth brass', 'Afro piano'],
    techniques: [
      'Polyrhythmic percussion patterns',
      'Call-and-response vocals',
      'Log drum programming',
      'Guitar riffs and patterns',
      'Layered percussion',
      'Afro-fusion chord progressions',
    ],
    mixingTips: [
      'Keep percussion bright and punchy',
      'Create space for multiple rhythmic elements',
      'Use reverb sparingly on drums',
      'Emphasize the groove elements',
      'Balance log drum with kick',
    ],
    famousProducers: ['P2J', 'Sarz', 'Masterkraft', 'Pheelz', 'London', 'Tempoe', 'Speroach Beatz'],
    keyFeatures: ['Polyrhythms', 'Log drum', 'Guitar patterns', 'Danceable grooves', 'Pidgin/English lyrics'],
  },
  {
    id: 'edm',
    name: 'EDM',
    color: '#00D9FF',
    bpmRange: [120, 150],
    description: 'Electronic Dance Music focuses on builds, drops, and high-energy production. It combines powerful basslines with synthetic elements.',
    instruments: ['Supersaw synths', 'Sub bass', 'Plucks', 'Risers', 'White noise', 'Impact sounds', 'Kick drums'],
    techniques: [
      'Build-up and drop structures',
      'Sidechain compression (pumping)',
      'Sound design and synthesis',
      'Layering synths for width',
      'Automation for energy',
      'Filter sweeps',
    ],
    mixingTips: [
      'Heavy limiting on master',
      'Aggressive sidechain on synths',
      'Wide stereo imaging on leads',
      'Mono bass under 150Hz',
      'Reference commercial tracks',
    ],
    famousProducers: ['Martin Garrix', 'Calvin Harris', 'Skrillex', 'Avicii', 'Deadmau5', 'Tiësto'],
    keyFeatures: ['High energy', 'Build-ups and drops', 'Synthetic sounds', 'Festival-ready'],
  },
  {
    id: 'jazz',
    name: 'Jazz',
    color: '#F59E0B',
    bpmRange: [80, 140],
    description: 'Jazz emphasizes improvisation, complex harmonies, and live instrumentation. Modern jazz production preserves the organic feel while enhancing clarity.',
    instruments: ['Upright bass', 'Drums (brushes/sticks)', 'Piano', 'Saxophone', 'Trumpet', 'Guitar'],
    techniques: [
      'Extended chord voicings',
      'Walking bass lines',
      'Swing feel and rhythm',
      'Improvisation sections',
      'Dynamic expression',
      'Call-and-response',
    ],
    mixingTips: [
      'Preserve natural dynamics',
      'Use room ambience',
      'Subtle compression only',
      'Natural instrument placement',
      'Minimal processing',
    ],
    famousProducers: ['Quincy Jones', 'Robert Glasper', 'Terrace Martin', 'Karriem Riggins', 'Flying Lotus'],
    keyFeatures: ['Improvisation', 'Complex harmony', 'Swing rhythm', 'Live instrumentation'],
  },
  {
    id: 'amapiano',
    name: 'Amapiano',
    color: '#06B6D4',
    bpmRange: [110, 120],
    description: 'Amapiano is a South African house subgenre featuring log drums, jazzy piano, and deep bass. It creates a hypnotic, groove-driven atmosphere.',
    instruments: ['Log drum', 'Piano (jazz chords)', 'Shaker', 'Deep bass', 'Synth pads', 'Percussion'],
    techniques: [
      'Log drum patterns',
      'Jazz-influenced piano chords',
      'Deep, rolling basslines',
      'Minimal but groovy percussion',
      'Vocal chops and samples',
      'Subtle builds',
    ],
    mixingTips: [
      'Deep, warm bass',
      'Clean, bright piano',
      'Punchy log drums',
      'Space in the mix',
      'Subtle reverb on elements',
    ],
    famousProducers: ['Kabza De Small', 'DJ Maphorisa', 'Vigro Deep', 'Mr JazziQ', 'De Mthuda'],
    keyFeatures: ['Log drum', 'Jazz piano', 'Deep bass', 'Hypnotic grooves'],
  },
];

const ProductionInsightsPage: React.FC = () => {
  const [selectedGenre, setSelectedGenre] = useState<GenreGuide>(productionGuides[0]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
          <Lightbulb className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Production Insights</h1>
          <p className="text-gray-400">Learn how different genres are produced</p>
        </div>
      </div>

      {/* Genre Selector */}
      <div className="flex flex-wrap gap-3">
        {productionGuides.map((genre) => (
          <button
            key={genre.id}
            onClick={() => setSelectedGenre(genre)}
            className={`px-4 py-2 rounded-full font-medium transition-all ${
              selectedGenre.id === genre.id
                ? 'text-white shadow-lg'
                : 'bg-white/5 hover:bg-white/10'
            }`}
            style={{
              backgroundColor: selectedGenre.id === genre.id ? genre.color : undefined,
              boxShadow: selectedGenre.id === genre.id ? `0 4px 20px ${genre.color}40` : undefined,
            }}
          >
            {genre.name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedGenre.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {/* Overview Card */}
          <div
            className="glass-card rounded-2xl p-6 border-l-4"
            style={{ borderColor: selectedGenre.color }}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <h2
                className="text-2xl font-bold"
                style={{ color: selectedGenre.color }}
              >
                {selectedGenre.name} Production Guide
              </h2>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg">
                <Radio className="w-4 h-4 text-purple-400" />
                <span className="text-sm">
                  BPM Range: <strong>{selectedGenre.bpmRange[0]} - {selectedGenre.bpmRange[1]}</strong>
                </span>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">{selectedGenre.description}</p>
            
            {/* Key Features */}
            <div className="flex flex-wrap gap-2 mt-4">
              {selectedGenre.keyFeatures.map((feature) => (
                <span
                  key={feature}
                  className="px-3 py-1 rounded-full text-sm"
                  style={{
                    backgroundColor: `${selectedGenre.color}20`,
                    color: selectedGenre.color,
                  }}
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Instruments */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Drum className="w-5 h-5" style={{ color: selectedGenre.color }} />
                <h3 className="text-lg font-semibold">Common Instruments</h3>
              </div>
              <ul className="space-y-2">
                {selectedGenre.instruments.map((instrument, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: selectedGenre.color }}
                    />
                    {instrument}
                  </li>
                ))}
              </ul>
            </div>

            {/* Techniques */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sliders className="w-5 h-5" style={{ color: selectedGenre.color }} />
                <h3 className="text-lg font-semibold">Production Techniques</h3>
              </div>
              <ul className="space-y-2">
                {selectedGenre.techniques.map((technique, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: selectedGenre.color }}
                    />
                    {technique}
                  </li>
                ))}
              </ul>
            </div>

            {/* Mixing Tips */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Volume2 className="w-5 h-5" style={{ color: selectedGenre.color }} />
                <h3 className="text-lg font-semibold">Mixing Tips</h3>
              </div>
              <ul className="space-y-2">
                {selectedGenre.mixingTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-300">
                    <span
                      className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                      style={{ backgroundColor: `${selectedGenre.color}20`, color: selectedGenre.color }}
                    >
                      {i + 1}
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            {/* Famous Producers */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5" style={{ color: selectedGenre.color }} />
                <h3 className="text-lg font-semibold">Notable Producers</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedGenre.famousProducers.map((producer) => (
                  <span
                    key={producer}
                    className="px-3 py-1.5 rounded-lg bg-white/5 text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    {producer}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Pro Tip */}
          <div
            className="glass-card rounded-2xl p-6 relative overflow-hidden"
            style={{ background: `linear-gradient(135deg, ${selectedGenre.color}10, transparent)` }}
          >
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${selectedGenre.color}20` }}
              >
                <Lightbulb className="w-6 h-6" style={{ color: selectedGenre.color }} />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Pro Tip</h4>
                <p className="text-gray-300">
                  When producing {selectedGenre.name}, focus on the core elements that define the genre.
                  Study reference tracks from {selectedGenre.famousProducers.slice(0, 2).join(' and ')} to
                  understand the nuances. Start with the {selectedGenre.bpmRange[0]}-{selectedGenre.bpmRange[1]} BPM
                  range and experiment with the signature sounds like {selectedGenre.instruments.slice(0, 2).join(' and ')}.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ProductionInsightsPage;
