import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const RecentlyPlayedItem = ({ item, onPlay }) => {
  const formatTimestamp = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffMinutes = Math.floor(diffTime / (1000 * 60));
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="group flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-lg hover:bg-muted transition-smooth cursor-pointer">
      <div className="relative w-14 h-14 md:w-16 md:h-16 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
        <Image
          src={item?.coverImage}
          alt={item?.coverImageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 
          transition-smooth flex items-center justify-center">
          <button
            onClick={(e) => {
              e?.stopPropagation();
              onPlay(item?.id);
            }}
            className="w-10 h-10 bg-primary text-primary-foreground rounded-full 
              flex items-center justify-center shadow-warm-lg
              hover:scale-110 active:scale-95 transition-smooth"
            aria-label={`Play ${item?.title}`}
          >
            <Icon name="Play" size={18} className="ml-0.5" />
          </button>
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm md:text-base font-semibold text-foreground truncate mb-1">
          {item?.title}
        </h4>
        <p className="text-xs md:text-sm text-muted-foreground truncate mb-1">
          {item?.artist}
        </p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Icon name={item?.type === 'song' ? 'Music' : 'Podcast'} size={14} />
          <span className="capitalize">{item?.type}</span>
          <span>•</span>
          <span>{formatTimestamp(item?.playedAt)}</span>
        </div>
      </div>
      <button
        className="w-8 h-8 md:w-10 md:h-10 flex-shrink-0 flex items-center justify-center 
          rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/50 
          transition-smooth"
        aria-label="More options"
      >
        <Icon name="MoreVertical" size={20} />
      </button>
    </div>
  );
};

export default RecentlyPlayedItem;