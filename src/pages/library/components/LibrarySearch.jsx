import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const LibrarySearch = ({ placeholder, onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (e) => {
    const value = e?.target?.value;
    setSearchQuery(value);
    onSearch(value);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    onSearch('');
  };

  return (
    <div className="px-4 md:px-6 lg:px-8 py-4">
      <div className="relative max-w-md">
        <Icon
          name="Search"
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder={placeholder}
          className="w-full h-11 pl-12 pr-12 bg-input border border-border rounded-lg
            text-sm md:text-base text-foreground placeholder:text-muted-foreground
            focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 
            focus:ring-offset-background transition-smooth"
          aria-label="Search library"
        />
        {searchQuery && (
          <button
            onClick={handleClearSearch}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground
              hover:text-foreground transition-smooth"
            aria-label="Clear search"
          >
            <Icon name="X" size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

export default LibrarySearch;