import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PlaylistResultCard = ({ playlist, onPlay, onFollow }) => {
  const [isFollowing, setIsFollowing] = useState(playlist?.isFollowing || false);

  const handlePlayClick = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    onPlay(playlist);
  };

  const handleFollowClick = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsFollowing(!isFollowing);
    onFollow(playlist);
  };

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  return (
    <Link
      to={`/playlist/${playlist?.id}`}
      className="group block bg-card rounded-lg p-4 hover:bg-muted/50 transition-smooth"
    >
      <div className="relative mb-3">
        <div className="aspect-square rounded-lg overflow-hidden bg-muted">
          <Image
            src={playlist?.coverImage}
            alt={playlist?.coverImageAlt}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
          />
        </div>
        <button
          onClick={handlePlayClick}
          className="absolute bottom-2 right-2 w-12 h-12 bg-primary text-primary-foreground 
            rounded-full flex items-center justify-center shadow-warm-lg
            opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0
            transition-all duration-300 hover:scale-110"
        >
          <Icon name="Play" size={20} />
        </button>
      </div>
      <div className="space-y-2">
        <h3 className="font-semibold text-foreground truncate text-sm md:text-base">
          {playlist?.name}
        </h3>
        
        <p className="text-muted-foreground text-xs md:text-sm line-clamp-2">
          {playlist?.description}
        </p>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>By {playlist?.creator}</span>
          <div className="flex items-center gap-2">
            <span>{playlist?.trackCount} songs</span>
            <span>•</span>
            <span>{formatDuration(playlist?.totalDuration)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Icon name="Play" size={12} />
            <span>{playlist?.playCount?.toLocaleString()} plays</span>
          </div>
          
          <Button
            variant={isFollowing ? "default" : "outline"}
            size="xs"
            onClick={handleFollowClick}
            iconName={isFollowing ? "Heart" : "Heart"}
            iconPosition="left"
          >
            {isFollowing ? 'Liked' : 'Like'}
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default PlaylistResultCard;