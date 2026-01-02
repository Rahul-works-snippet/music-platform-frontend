import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ArtistResultCard = ({ artist, onFollow }) => {
  const [isFollowing, setIsFollowing] = useState(artist?.isFollowing || false);

  const handleFollowClick = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsFollowing(!isFollowing);
    onFollow(artist);
  };

  const formatFollowers = (count) => {
    if (count >= 1000000) {
      return `${(count / 1000000)?.toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000)?.toFixed(1)}K`;
    }
    return count?.toString();
  };

  return (
    <Link
      to={`/artist/${artist?.id}`}
      className="group block bg-card rounded-lg p-4 hover:bg-muted/50 transition-smooth text-center"
    >
      <div className="relative mb-4">
        <div className="w-24 h-24 md:w-32 md:h-32 mx-auto rounded-full overflow-hidden bg-muted">
          <Image
            src={artist?.profileImage}
            alt={artist?.profileImageAlt}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
          />
        </div>
        {artist?.isVerified && (
          <div className="absolute bottom-0 right-1/2 translate-x-1/2 translate-y-1/2 
            w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <Icon name="Check" size={14} className="text-primary-foreground" />
          </div>
        )}
      </div>
      <div className="space-y-2">
        <h3 className="font-semibold text-foreground truncate text-sm md:text-base">
          {artist?.name}
        </h3>
        
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <span>{formatFollowers(artist?.followers)} followers</span>
          <span>•</span>
          <span>{artist?.genre}</span>
        </div>

        <Button
          variant={isFollowing ? "default" : "outline"}
          size="sm"
          onClick={handleFollowClick}
          iconName={isFollowing ? "UserCheck" : "UserPlus"}
          iconPosition="left"
          fullWidth
          className="mt-3"
        >
          {isFollowing ? 'Following' : 'Follow'}
        </Button>
      </div>
    </Link>
  );
};

export default ArtistResultCard;