import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

import Select from '../../../components/ui/Select';

const SearchFilterBar = ({ onSearch, onFilter }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('dateAdded');

  const sortOptions = [
    { value: 'dateAdded', label: 'Date Added' },
    { value: 'title', label: 'Title (A-Z)' },
    { value: 'artist', label: 'Artist (A-Z)' },
    { value: 'album', label: 'Album (A-Z)' },
    { value: 'duration', label: 'Duration' }
  ];

  const handleSearchChange = (e) => {
    const value = e?.target?.value;
    setSearchQuery(value);
    onSearch(value);
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    onFilter(value);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    onSearch('');
  };

  return (
    <div className="flex flex-col md:flex-row gap-3 md:gap-4 p-4 bg-card border border-border rounded-lg">
      <div className="flex-1 relative">
        <Icon
          name="Search"
          size={20}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search in playlist..."
          className="w-full h-10 pl-10 pr-10 bg-input border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-3 focus:ring-primary transition-smooth"
          aria-label="Search tracks"
        />
        {searchQuery && (
          <button
            onClick={handleClearSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
            aria-label="Clear search"
          >
            <Icon name="X" size={16} />
          </button>
        )}
      </div>

      <div className="w-full md:w-48">
        <Select
          options={sortOptions}
          value={sortBy}
          onChange={handleSortChange}
          placeholder="Sort by..."
        />
      </div>
    </div>
  );
};

export default SearchFilterBar;