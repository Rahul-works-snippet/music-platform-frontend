import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PodcastResultItem = ({ podcast, onPlay, onSubscribe }) => {
  const [isSubscribed, setIsSubscribed] = useState(podcast?.isSubscribed || false);

  const handlePlayClick = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    onPlay(podcast);
  };

  const handleSubscribeClick = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsSubscribed(!isSubscribed);
    onSubscribe(podcast);
  };

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <Link
      to={`/podcast/${podcast?.id}`}
      className="group block bg-card rounded-lg p-4 hover:bg-muted/50 transition-smooth"
    >
      <div className="flex gap-4">
        <div className="relative flex-shrink-0">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden bg-muted">
            <Image
              src={podcast?.coverImage}
              alt={podcast?.coverImageAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <button
            onClick={handlePlayClick}
            className="absolute inset-0 flex items-center justify-center bg-black/60 
              opacity-0 group-hover:opacity-100 transition-smooth rounded-lg"
          >
            <Icon name="Play" size={24} className="text-white" />
          </button>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-foreground line-clamp-2 text-sm md:text-base">
              {podcast?.title}
            </h3>
            <Button
              variant={isSubscribed ? "default" : "outline"}
              size="sm"
              onClick={handleSubscribeClick}
              iconName={isSubscribed ? "Check" : "Plus"}
              iconPosition="left"
              className="flex-shrink-0"
            >
              {isSubscribed ? 'Subscribed' : 'Subscribe'}
            </Button>
          </div>

          <p className="text-muted-foreground text-xs md:text-sm mb-2">
            {podcast?.host} • {podcast?.showName}
          </p>

          <p className="text-muted-foreground text-xs md:text-sm line-clamp-2 mb-3">
            {podcast?.description}
          </p>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Icon name="Clock" size={14} />
              <span>{formatDuration(podcast?.duration)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Icon name="Calendar" size={14} />
              <span>{formatDate(podcast?.publishDate)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Icon name="Play" size={14} />
              <span>{podcast?.playCount?.toLocaleString()} plays</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PodcastResultItem;