import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ type, onAction }) => {
  const getEmptyStateContent = () => {
    switch (type) {
      case 'playlists':
        return {
          icon: 'ListMusic',
          title: 'No playlists yet',
          description: 'Create your first playlist to organize your favorite music',
          actionLabel: 'Create Playlist',
          actionIcon: 'Plus'
        };
      case 'liked':
        return {
          icon: 'Heart',
          title: 'No liked songs',
          description: 'Start liking songs to build your personal collection',
          actionLabel: 'Explore Music',
          actionIcon: 'Search'
        };
      case 'recent':
        return {
          icon: 'Clock',
          title: 'No recent plays',
          description: 'Your listening history will appear here',
          actionLabel: 'Browse Library',
          actionIcon: 'Library'
        };
      case 'downloaded':
        return {
          icon: 'Download',
          title: 'No downloads',
          description: 'Download music to listen offline',
          actionLabel: 'Explore Music',
          actionIcon: 'Search'
        };
      default:
        return {
          icon: 'Music',
          title: 'Nothing here',
          description: 'Start exploring to fill your library',
          actionLabel: 'Get Started',
          actionIcon: 'ArrowRight'
        };
    }
  };

  const content = getEmptyStateContent();

  return (
    <div className="flex flex-col items-center justify-center py-16 md:py-24 px-4">
      <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-muted flex items-center 
        justify-center mb-6">
        <Icon name={content?.icon} size={40} className="text-muted-foreground" />
      </div>
      <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-2 text-center">
        {content?.title}
      </h3>
      <p className="text-sm md:text-base text-muted-foreground mb-6 text-center max-w-md">
        {content?.description}
      </p>
      <Button
        variant="default"
        iconName={content?.actionIcon}
        iconPosition="left"
        onClick={onAction}
      >
        {content?.actionLabel}
      </Button>
    </div>
  );
};

export default EmptyState;