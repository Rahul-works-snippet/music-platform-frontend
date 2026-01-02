import React from 'react';
import EpisodeCard from './EpisodeCard';
import Icon from '../../../components/AppIcon';

const EpisodeList = ({ episodes, onPlay, onDownload, onShare, currentPlayingId, viewMode }) => {
  if (episodes?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-8 md:p-12 lg:p-16 text-center">
        <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 mx-auto mb-4 md:mb-6 rounded-full bg-muted flex items-center justify-center">
          <Icon name="Podcast" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground mb-2">
          No Episodes Found
        </h3>
        <p className="text-sm md:text-base text-muted-foreground max-w-md mx-auto">
          No episodes match your current filters. Try adjusting your search criteria or clear all filters.
        </p>
      </div>
    );
  }

  return (
    <div className={`space-y-3 md:space-y-4 ${viewMode === 'compact' ? 'lg:space-y-2' : ''}`}>
      {episodes?.map((episode) => (
        <EpisodeCard
          key={episode?.id}
          episode={episode}
          onPlay={onPlay}
          onDownload={onDownload}
          onShare={onShare}
          isPlaying={currentPlayingId === episode?.id}
        />
      ))}
    </div>
  );
};

export default EpisodeList;