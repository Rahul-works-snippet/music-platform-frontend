import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrackListItem = ({ 
  track, 
  index, 
  isPlaying, 
  onPlay, 
  onToggleFavorite, 
  onRemove,
  onAddToPlaylist,
  isSelected,
  onToggleSelect
}) => {
  const [showContextMenu, setShowContextMenu] = useState(false);

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <>
      {/* Desktop View */}
      <div className="hidden lg:grid grid-cols-[auto_1fr_1fr_1fr_auto_auto_auto] gap-4 items-center px-4 py-3 rounded-lg hover:bg-muted transition-smooth group">
        <div className="flex items-center gap-3 min-w-0">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onToggleSelect}
            className="w-4 h-4 rounded border-border text-primary focus:ring-3 focus:ring-primary"
            aria-label={`Select ${track?.title}`}
          />
          <span className="text-sm text-muted-foreground mono min-w-6 text-right">
            {index + 1}
          </span>
          <button
            onClick={onPlay}
            className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 relative group/play"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            <Image
              src={track?.albumArt}
              alt={track?.albumArtAlt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-background/80 flex items-center justify-center opacity-0 group-hover/play:opacity-100 transition-smooth">
              <Icon name={isPlaying ? 'Pause' : 'Play'} size={20} className="text-primary" />
            </div>
          </button>
        </div>

        <div className="min-w-0">
          <p className={`text-sm font-medium truncate ${isPlaying ? 'text-primary' : 'text-foreground'}`}>
            {track?.title}
          </p>
          <p className="text-xs text-muted-foreground truncate">{track?.artist}</p>
        </div>

        <p className="text-sm text-muted-foreground truncate">{track?.album}</p>

        <p className="text-xs text-muted-foreground">{formatDate(track?.dateAdded)}</p>

        <button
          onClick={onToggleFavorite}
          className="p-2 rounded-lg hover:bg-background transition-smooth opacity-0 group-hover:opacity-100"
          aria-label={track?.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Icon
            name="Heart"
            size={18}
            className={track?.isFavorite ? 'text-primary fill-primary' : 'text-muted-foreground'}
          />
        </button>

        <span className="text-sm text-muted-foreground mono">{formatDuration(track?.duration)}</span>

        <div className="relative">
          <button
            onClick={() => setShowContextMenu(!showContextMenu)}
            className="p-2 rounded-lg hover:bg-background transition-smooth opacity-0 group-hover:opacity-100"
            aria-label="More options"
          >
            <Icon name="MoreHorizontal" size={18} className="text-muted-foreground" />
          </button>

          {showContextMenu && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowContextMenu(false)}
              />
              <div className="absolute right-0 top-full mt-1 w-48 bg-card border border-border rounded-lg shadow-warm-lg z-50 py-1">
                <button
                  onClick={() => {
                    onAddToPlaylist();
                    setShowContextMenu(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-foreground hover:bg-muted transition-smooth"
                >
                  <Icon name="Plus" size={16} />
                  Add to Playlist
                </button>
                <button
                  onClick={() => {
                    onRemove();
                    setShowContextMenu(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-error hover:bg-muted transition-smooth"
                >
                  <Icon name="Trash2" size={16} />
                  Remove from Playlist
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      {/* Mobile/Tablet View */}
      <div className="lg:hidden bg-card border border-border rounded-lg p-4">
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onToggleSelect}
            className="mt-1 w-4 h-4 rounded border-border text-primary focus:ring-3 focus:ring-primary flex-shrink-0"
            aria-label={`Select ${track?.title}`}
          />

          <button
            onClick={onPlay}
            className="w-12 h-12 md:w-14 md:h-14 rounded-lg overflow-hidden flex-shrink-0 relative group/play"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            <Image
              src={track?.albumArt}
              alt={track?.albumArtAlt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-background/80 flex items-center justify-center opacity-0 group-hover/play:opacity-100 transition-smooth">
              <Icon name={isPlaying ? 'Pause' : 'Play'} size={20} className="text-primary" />
            </div>
          </button>

          <div className="flex-1 min-w-0">
            <p className={`text-sm md:text-base font-medium line-clamp-1 ${isPlaying ? 'text-primary' : 'text-foreground'}`}>
              {track?.title}
            </p>
            <p className="text-xs md:text-sm text-muted-foreground line-clamp-1">{track?.artist}</p>
            <p className="text-xs text-muted-foreground mt-1">{track?.album}</p>
            <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
              <span>{formatDate(track?.dateAdded)}</span>
              <span>•</span>
              <span className="mono">{formatDuration(track?.duration)}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 flex-shrink-0">
            <button
              onClick={onToggleFavorite}
              className="p-2 rounded-lg hover:bg-muted transition-smooth"
              aria-label={track?.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Icon
                name="Heart"
                size={18}
                className={track?.isFavorite ? 'text-primary fill-primary' : 'text-muted-foreground'}
              />
            </button>

            <div className="relative">
              <button
                onClick={() => setShowContextMenu(!showContextMenu)}
                className="p-2 rounded-lg hover:bg-muted transition-smooth"
                aria-label="More options"
              >
                <Icon name="MoreHorizontal" size={18} className="text-muted-foreground" />
              </button>

              {showContextMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowContextMenu(false)}
                  />
                  <div className="absolute right-0 top-full mt-1 w-48 bg-card border border-border rounded-lg shadow-warm-lg z-50 py-1">
                    <button
                      onClick={() => {
                        onAddToPlaylist();
                        setShowContextMenu(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-foreground hover:bg-muted transition-smooth"
                    >
                      <Icon name="Plus" size={16} />
                      Add to Playlist
                    </button>
                    <button
                      onClick={() => {
                        onRemove();
                        setShowContextMenu(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-error hover:bg-muted transition-smooth"
                    >
                      <Icon name="Trash2" size={16} />
                      Remove from Playlist
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TrackListItem;