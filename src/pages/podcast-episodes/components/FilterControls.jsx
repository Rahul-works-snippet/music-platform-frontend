import React from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';


const FilterControls = ({ filters, onFilterChange, onClearFilters, viewMode, onViewModeChange }) => {
  const statusOptions = [
    { value: 'all', label: 'All Episodes' },
    { value: 'unplayed', label: 'Unplayed' },
    { value: 'played', label: 'Played' },
    { value: 'in-progress', label: 'In Progress' }
  ];

  const durationOptions = [
    { value: 'all', label: 'Any Duration' },
    { value: 'short', label: 'Under 30 min' },
    { value: 'medium', label: '30-60 min' },
    { value: 'long', label: 'Over 60 min' }
  ];

  const dateOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'year', label: 'This Year' }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'duration-asc', label: 'Shortest First' },
    { value: 'duration-desc', label: 'Longest First' }
  ];

  const hasActiveFilters = 
    filters?.status !== 'all' || 
    filters?.duration !== 'all' || 
    filters?.date !== 'all' ||
    filters?.sort !== 'newest';

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-5 lg:p-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
        <h2 className="text-lg md:text-xl font-semibold text-foreground">
          Filter Episodes
        </h2>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            iconName={viewMode === 'detailed' ? 'List' : 'Grid'}
            onClick={onViewModeChange}
          />
          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              iconName="X"
              iconPosition="left"
              onClick={onClearFilters}
            >
              Clear Filters
            </Button>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <Select
          label="Status"
          options={statusOptions}
          value={filters?.status}
          onChange={(value) => onFilterChange('status', value)}
        />

        <Select
          label="Duration"
          options={durationOptions}
          value={filters?.duration}
          onChange={(value) => onFilterChange('duration', value)}
        />

        <Select
          label="Published"
          options={dateOptions}
          value={filters?.date}
          onChange={(value) => onFilterChange('date', value)}
        />

        <Select
          label="Sort By"
          options={sortOptions}
          value={filters?.sort}
          onChange={(value) => onFilterChange('sort', value)}
        />
      </div>
    </div>
  );
};

export default FilterControls;