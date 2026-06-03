import React from 'react';
import { motion } from 'framer-motion';
import { Filter, X, ChevronDown } from 'lucide-react';
import { Genre, MusicFilters } from '../../types';

interface FilterBarProps {
  filters: MusicFilters;
  genres: Genre[];
  countries: string[];
  years: string[];
  onFilterChange: (filters: MusicFilters) => void;
  onClearFilters: () => void;
}

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'trending', label: 'Trending' },
];

const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  genres,
  countries,
  years,
  onFilterChange,
  onClearFilters,
}) => {
  const hasActiveFilters = Object.values(filters).some((v) => v && v !== '');

  const SelectField = ({
    label,
    value,
    options,
    onChange,
    placeholder,
  }: {
    label: string;
    value: string | undefined;
    options: { value: string; label: string }[];
    onChange: (value: string) => void;
    placeholder: string;
  }) => (
    <div className="relative">
      <label className="block text-xs text-gray-400 mb-1.5">{label}</label>
      <div className="relative">
        <select
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none bg-white/5 border border-white/10 rounded-lg px-3 py-2 pr-8 text-sm focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all cursor-pointer"
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-gray-900">
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-xl p-4 mb-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-purple-400" />
          <span className="font-medium">Filters</span>
        </div>
        
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <X className="w-4 h-4" />
            Clear All
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Genre Filter */}
        <SelectField
          label="Genre"
          value={filters.genre}
          options={genres.map((g) => ({ value: g._id, label: g.name }))}
          onChange={(value) => onFilterChange({ ...filters, genre: value })}
          placeholder="All Genres"
        />

        {/* Country Filter */}
        <SelectField
          label="Country"
          value={filters.country}
          options={countries.map((c) => ({ value: c, label: c }))}
          onChange={(value) => onFilterChange({ ...filters, country: value })}
          placeholder="All Countries"
        />

        {/* Year Filter */}
        <SelectField
          label="Year"
          value={filters.year}
          options={years.map((y) => ({ value: y, label: y }))}
          onChange={(value) => onFilterChange({ ...filters, year: value })}
          placeholder="All Years"
        />

        {/* Sort */}
        <SelectField
          label="Sort By"
          value={filters.sort}
          options={sortOptions}
          onChange={(value) => onFilterChange({ ...filters, sort: value as MusicFilters['sort'] })}
          placeholder="Default"
        />
      </div>

      {/* Active Filters Tags */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/5">
          {filters.genre && (
            <span className="badge badge-primary flex items-center gap-1">
              {genres.find((g) => g._id === filters.genre)?.name || filters.genre}
              <button onClick={() => onFilterChange({ ...filters, genre: undefined })}>
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.country && (
            <span className="badge badge-primary flex items-center gap-1">
              {filters.country}
              <button onClick={() => onFilterChange({ ...filters, country: undefined })}>
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.year && (
            <span className="badge badge-primary flex items-center gap-1">
              {filters.year}
              <button onClick={() => onFilterChange({ ...filters, year: undefined })}>
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.sort && filters.sort !== 'newest' && (
            <span className="badge badge-primary flex items-center gap-1">
              {sortOptions.find((s) => s.value === filters.sort)?.label}
              <button onClick={() => onFilterChange({ ...filters, sort: undefined })}>
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default FilterBar;
