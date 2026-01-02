import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const SearchFilters = ({ onFiltersChange, isVisible, onToggle }) => {
  const [filters, setFilters] = useState({
    genre: '',
    duration: '',
    releaseDate: '',
    popularity: 'relevance'
  });

  const genreOptions = [
    { value: '', label: 'All Genres' },
    { value: 'pop', label: 'Pop' },
    { value: 'rock', label: 'Rock' },
    { value: 'jazz', label: 'Jazz' },
    { value: 'classical', label: 'Classical' },
    { value: 'electronic', label: 'Electronic' },
    { value: 'hip-hop', label: 'Hip Hop' },
    { value: 'country', label: 'Country' },
    { value: 'r&b', label: 'R&B' }
  ];

  const durationOptions = [
    { value: '', label: 'Any Duration' },
    { value: 'short', label: 'Under 3 minutes' },
    { value: 'medium', label: '3-6 minutes' },
    { value: 'long', label: 'Over 6 minutes' }
  ];

  const releaseDateOptions = [
    { value: '', label: 'Any Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'year', label: 'This Year' },
    { value: '2024', label: '2024' },
    { value: '2023', label: '2023' },
    { value: 'older', label: 'Older' }
  ];

  const popularityOptions = [
    { value: 'relevance', label: 'Most Relevant' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'recent', label: 'Most Recent' },
    { value: 'alphabetical', label: 'A-Z' },
    { value: 'duration', label: 'Duration' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      genre: '',
      duration: '',
      releaseDate: '',
      popularity: 'relevance'
    };
    setFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const hasActiveFilters = filters?.genre || filters?.duration || filters?.releaseDate || filters?.popularity !== 'relevance';

  return (
    <div className={`
      bg-card border border-border rounded-lg overflow-hidden transition-smooth
      ${isVisible ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
    `}>
      <div className="p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Filters</h3>
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                iconName="X"
                iconPosition="left"
              >
                Clear All
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              iconName="ChevronUp"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Select
            label="Genre"
            options={genreOptions}
            value={filters?.genre}
            onChange={(value) => handleFilterChange('genre', value)}
            placeholder="Select genre"
          />

          <Select
            label="Duration"
            options={durationOptions}
            value={filters?.duration}
            onChange={(value) => handleFilterChange('duration', value)}
            placeholder="Select duration"
          />

          <Select
            label="Release Date"
            options={releaseDateOptions}
            value={filters?.releaseDate}
            onChange={(value) => handleFilterChange('releaseDate', value)}
            placeholder="Select time period"
          />

          <Select
            label="Sort By"
            options={popularityOptions}
            value={filters?.popularity}
            onChange={(value) => handleFilterChange('popularity', value)}
          />
        </div>

        {hasActiveFilters && (
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex flex-wrap gap-2">
              {filters?.genre && (
                <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                  <span>Genre: {genreOptions?.find(g => g?.value === filters?.genre)?.label}</span>
                  <button
                    onClick={() => handleFilterChange('genre', '')}
                    className="hover:bg-primary/20 rounded-full p-0.5"
                  >
                    <Icon name="X" size={14} />
                  </button>
                </div>
              )}
              {filters?.duration && (
                <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                  <span>Duration: {durationOptions?.find(d => d?.value === filters?.duration)?.label}</span>
                  <button
                    onClick={() => handleFilterChange('duration', '')}
                    className="hover:bg-primary/20 rounded-full p-0.5"
                  >
                    <Icon name="X" size={14} />
                  </button>
                </div>
              )}
              {filters?.releaseDate && (
                <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                  <span>Released: {releaseDateOptions?.find(r => r?.value === filters?.releaseDate)?.label}</span>
                  <button
                    onClick={() => handleFilterChange('releaseDate', '')}
                    className="hover:bg-primary/20 rounded-full p-0.5"
                  >
                    <Icon name="X" size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchFilters;