import React from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const PlaylistCard = ({ playlist }) => {
  const navigate = useNavigate();

  const handlePlaylistClick = () => {
    navigate('/playlist-details', { state: { playlist } });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div
      onClick={handlePlaylistClick}
      className="group bg-card border border-border rounded-lg overflow-hidden 
        hover:shadow-warm-lg transition-smooth cursor-pointer"
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={playlist?.coverImage}
          alt={playlist?.coverImageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
        <button
          onClick={(e) => {
            e?.stopPropagation();
          }}
          className="absolute bottom-3 right-3 w-12 h-12 bg-primary text-primary-foreground 
            rounded-full flex items-center justify-center shadow-warm-lg
            opacity-0 group-hover:opacity-100 transition-smooth
            hover:scale-110 active:scale-95"
          aria-label={`Play ${playlist?.name}`}
        >
          <Icon name="Play" size={20} className="ml-0.5" />
        </button>
      </div>
      <div className="p-4">
        <h3 className="text-base md:text-lg font-semibold text-foreground truncate mb-1">
          {playlist?.name}
        </h3>
        <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground mb-2">
          <span>{playlist?.trackCount} songs</span>
          <span>•</span>
          <span>{playlist?.duration}</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Updated {formatDate(playlist?.lastModified)}
        </p>
      </div>
    </div>
  );
};

export default PlaylistCard;