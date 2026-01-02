import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LibraryHeader = ({ activeTab, onCreatePlaylist, onClearHistory, onSort, sortBy }) => {
  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'playlists':
        return 'Your Playlists';
      case 'liked':
        return 'Liked Songs';
      case 'recent':
        return 'Recently Played';
      case 'downloaded':
        return 'Downloaded';
      default:
        return 'Library';
    }
  };

  const sortOptions = [
    { value: 'name', label: 'Name', icon: 'ArrowUpAZ' },
    { value: 'date', label: 'Date Added', icon: 'Calendar' },
    { value: 'recent', label: 'Recently Played', icon: 'Clock' }
  ];

  return (
    <div className="px-4 md:px-6 lg:px-8 py-4 md:py-6 border-b border-border">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-1">
            {getHeaderTitle()}
          </h1>
          <p className="text-sm md:text-base text-muted-foreground">
            {activeTab === 'playlists' && 'Organize your music into collections'}
            {activeTab === 'liked' && 'All your favorite tracks in one place'}
            {activeTab === 'recent' && 'Your listening history'}
            {activeTab === 'downloaded' && 'Available offline'}
          </p>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          {activeTab === 'playlists' && (
            <Button
              variant="default"
              iconName="Plus"
              iconPosition="left"
              onClick={onCreatePlaylist}
              className="flex-shrink-0"
            >
              <span className="hidden sm:inline">Create Playlist</span>
              <span className="sm:hidden">Create</span>
            </Button>
          )}

          {activeTab === 'recent' && (
            <Button
              variant="outline"
              iconName="Trash2"
              iconPosition="left"
              onClick={onClearHistory}
              className="flex-shrink-0"
            >
              <span className="hidden sm:inline">Clear History</span>
              <span className="sm:hidden">Clear</span>
            </Button>
          )}

          {(activeTab === 'playlists' || activeTab === 'liked') && (
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => onSort(e?.target?.value)}
                className="appearance-none h-10 pl-10 pr-10 bg-input border border-border 
                  rounded-lg text-sm text-foreground cursor-pointer
                  hover:bg-muted transition-smooth focus:outline-none focus:ring-2 
                  focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              >
                {sortOptions?.map((option) => (
                  <option key={option?.value} value={option?.value}>
                    {option?.label}
                  </option>
                ))}
              </select>
              <Icon
                name={sortOptions?.find(opt => opt?.value === sortBy)?.icon || 'ArrowUpAZ'}
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              />
              <Icon
                name="ChevronDown"
                size={18}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LibraryHeader;