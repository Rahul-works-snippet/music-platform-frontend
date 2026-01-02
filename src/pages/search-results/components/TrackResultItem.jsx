import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';


const TrackResultItem = ({ track, onPlay, onAddToPlaylist, onToggleFavorite }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const handlePlayClick = () => {
    setIsPlaying(!isPlaying);
    onPlay(track);
  };

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds?.toString()?.padStart(2, '0')}`;
  };

  return (
    <div className="group flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-smooth">
      <div className="relative flex-shrink-0">
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg overflow-hidden bg-muted">
          <Image
            src={track?.albumArt}
            alt={track?.albumArtAlt}
            className="w-full h-full object-cover"
          />
        </div>
        <button
          onClick={handlePlayClick}
          className="absolute inset-0 flex items-center justify-center bg-black/60 
            opacity-0 group-hover:opacity-100 transition-smooth rounded-lg"
        >
          <Icon
            name={isPlaying ? 'Pause' : 'Play'}
            size={20}
            className="text-white"
          />
        </button>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-foreground truncate text-sm md:text-base">
          {track?.title}
        </h4>
        <p className="text-muted-foreground truncate text-xs md:text-sm">
          {track?.artist} • {track?.album}
        </p>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <span className="text-muted-foreground text-xs md:text-sm mono">
          {formatDuration(track?.duration)}
        </span>

        <button
          onClick={() => onToggleFavorite(track)}
          className={`
            w-8 h-8 rounded-full flex items-center justify-center transition-smooth
            opacity-0 group-hover:opacity-100
            ${track?.isFavorited
              ? 'text-red-500 opacity-100' :'text-muted-foreground hover:text-foreground'
            }
          `}
        >
          <Icon
            name={track?.isFavorited ? 'Heart' : 'Heart'}
            size={18}
            className={track?.isFavorited ? 'fill-current' : ''}
          />
        </button>

        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="w-8 h-8 rounded-full flex items-center justify-center 
              text-muted-foreground hover:text-foreground transition-smooth
              opacity-0 group-hover:opacity-100"
          >
            <Icon name="MoreHorizontal" size={18} />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-full mt-1 bg-card border border-border 
              rounded-lg shadow-warm-lg py-2 z-50 min-w-48">
              <button
                onClick={() => {
                  onAddToPlaylist(track);
                  setShowMenu(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-muted transition-smooth"
              >
                <Icon name="Plus" size={16} />
                <span className="text-sm">Add to Playlist</span>
              </button>
              <button
                onClick={() => setShowMenu(false)}
                className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-muted transition-smooth"
              >
                <Icon name="Share" size={16} />
                <span className="text-sm">Share</span>
              </button>
              <button
                onClick={() => setShowMenu(false)}
                className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-muted transition-smooth"
              >
                <Icon name="Download" size={16} />
                <span className="text-sm">Download</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrackResultItem;