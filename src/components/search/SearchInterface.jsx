import React, { useState, useEffect, useCallback } from 'react';
import Icon from '../AppIcon';


const SearchInterface = ({ onSearch, placeholder = 'Search for songs, artists, albums, or podcasts...' }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const mockSuggestions = [
    { type: 'artist', name: 'Aurora Waves', icon: 'User' },
    { type: 'album', name: 'Celestial Sounds', icon: 'Disc' },
    { type: 'song', name: 'Midnight Dreams', icon: 'Music' },
    { type: 'podcast', name: 'Tech Talk Daily', icon: 'Podcast' },
    { type: 'playlist', name: 'Chill Vibes', icon: 'ListMusic' }
  ];

  const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  };

  const debouncedSearch = useCallback(
    debounce((query) => {
      if (query?.trim()?.length > 0) {
        setIsSearching(true);
        setTimeout(() => {
          const filtered = mockSuggestions?.filter(item =>
            item?.name?.toLowerCase()?.includes(query?.toLowerCase())
          );
          setSuggestions(filtered);
          setIsSearching(false);
        }, 300);
      } else {
        setSuggestions([]);
        setIsSearching(false);
      }
    }, 300),
    []
  );

  useEffect(() => {
    debouncedSearch(searchQuery);
  }, [searchQuery, debouncedSearch]);

  const handleSearchChange = (e) => {
    const value = e?.target?.value;
    setSearchQuery(value);
    setShowSuggestions(true);
  };

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      setShowSuggestions(false);
      if (onSearch) {
        onSearch(searchQuery);
      }
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion?.name);
    setShowSuggestions(false);
    if (onSearch) {
      onSearch(suggestion?.name);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
  };

  return (
    <div className="relative w-full max-w-2xl">
      <form onSubmit={handleSearchSubmit} className="relative">
        <div className="relative">
          <Icon
            name="Search"
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            onFocus={() => setShowSuggestions(true)}
            placeholder={placeholder}
            className="w-full h-12 pl-12 pr-12 bg-input border border-border rounded-lg
              text-foreground placeholder:text-muted-foreground
              focus:outline-none focus:ring-3 focus:ring-primary focus:ring-offset-2 
              focus:ring-offset-background transition-smooth"
            aria-label="Search input"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground
                hover:text-foreground transition-smooth"
              aria-label="Clear search"
            >
              <Icon name="X" size={20} />
            </button>
          )}
        </div>
      </form>
      {showSuggestions && suggestions?.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border 
          rounded-lg shadow-warm-lg overflow-hidden z-50">
          <ul className="py-2">
            {suggestions?.map((suggestion, index) => (
              <li key={index}>
                <button
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted transition-smooth text-left"
                >
                  <Icon
                    name={suggestion?.icon}
                    size={20}
                    className="text-muted-foreground flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {suggestion?.name}
                    </p>
                    <p className="text-xs text-muted-foreground capitalize">
                      {suggestion?.type}
                    </p>
                  </div>
                  <Icon
                    name="ArrowUpRight"
                    size={16}
                    className="text-muted-foreground flex-shrink-0"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {isSearching && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border 
          rounded-lg shadow-warm-lg p-4 z-50">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 border-2 border-primary border-t-transparent 
              rounded-full animate-spin" />
            <p className="text-sm text-muted-foreground">Searching...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchInterface;