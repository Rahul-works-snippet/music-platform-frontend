import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const LikedSongItem = ({ song, onUnlike, onAddToPlaylist }) => {
  const [isLiked, setIsLiked] = useState(true);

  const handleUnlike = (e) => {
    e?.stopPropagation();
    setIsLiked(false);
    setTimeout(() => {
      onUnlike(song?.id);
    }, 300);
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div
      className={`
        group flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-lg
        hover:bg-muted transition-smooth cursor-pointer
        ${!isLiked ? 'opacity-0' : 'opacity-100'}
      `}
    >
      <button
        className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0 rounded-lg bg-primary/10 
          text-primary flex items-center justify-center
          opacity-0 group-hover:opacity-100 transition-smooth
          hover:bg-primary hover:text-primary-foreground"
        aria-label={`Play ${song?.title}`}
      >
        <Icon name="Play" size={20} className="ml-0.5" />
      </button>
      <div className="w-12 h-12 md:w-14 md:h-14 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
        <Image
          src={song?.albumArt}
          alt={song?.albumArtAlt}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm md:text-base font-semibold text-foreground truncate">
          {song?.title}
        </h4>
        <p className="text-xs md:text-sm text-muted-foreground truncate">
          {song?.artist}
        </p>
      </div>
      <div className="hidden md:block text-sm text-muted-foreground">
        {song?.album}
      </div>
      <div className="hidden lg:block text-sm text-muted-foreground">
        {formatDate(song?.likedAt)}
      </div>
      <div className="flex items-center gap-2 md:gap-3">
        <button
          onClick={handleUnlike}
          className={`
            w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full
            transition-smooth
            ${isLiked ? 'text-primary' : 'text-muted-foreground'}
            hover:bg-muted hover:scale-110
          `}
          aria-label="Unlike song"
        >
          <Icon name={isLiked ? 'Heart' : 'Heart'} size={20} fill={isLiked ? 'currentColor' : 'none'} />
        </button>

        <button
          onClick={(e) => {
            e?.stopPropagation();
            onAddToPlaylist(song?.id);
          }}
          className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full
            text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
          aria-label="Add to playlist"
        >
          <Icon name="Plus" size={20} />
        </button>

        <span className="text-xs md:text-sm text-muted-foreground mono min-w-12 text-right">
          {formatDuration(song?.duration)}
        </span>
      </div>
    </div>
  );
};

export default LikedSongItem;