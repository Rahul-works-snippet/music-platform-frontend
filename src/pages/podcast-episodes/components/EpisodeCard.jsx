import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EpisodeCard = ({ episode, onPlay, onDownload, onShare, isPlaying }) => {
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
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-5 lg:p-6 hover:shadow-warm-md transition-smooth">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="w-full sm:w-24 md:w-28 lg:w-32 flex-shrink-0">
          <div className="aspect-square rounded-lg overflow-hidden">
            <Image
              src={episode?.thumbnail}
              alt={episode?.thumbnailAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="text-base md:text-lg font-semibold text-foreground line-clamp-2">
              {episode?.title}
            </h3>
            {episode?.isNew && (
              <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full flex-shrink-0">
                New
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-3 text-xs md:text-sm text-muted-foreground">
            <span>{formatDate(episode?.publishDate)}</span>
            <span>•</span>
            <span>{formatDuration(episode?.duration)}</span>
            {episode?.isPlayed && (
              <>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Icon name="Check" size={14} className="text-success" />
                  <span>Played</span>
                </div>
              </>
            )}
            {episode?.isDownloaded && (
              <>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Icon name="Download" size={14} className="text-primary" />
                  <span>Downloaded</span>
                </div>
              </>
            )}
          </div>

          <p className="text-sm md:text-base text-muted-foreground line-clamp-2 mb-4">
            {episode?.description}
          </p>

          {episode?.progress > 0 && episode?.progress < 100 && (
            <div className="mb-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                <span>Progress</span>
                <span>{episode?.progress}%</span>
              </div>
              <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-smooth"
                  style={{ width: `${episode?.progress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 md:gap-3">
            <Button
              variant={isPlaying ? "secondary" : "default"}
              size="sm"
              iconName={isPlaying ? "Pause" : "Play"}
              iconPosition="left"
              onClick={() => onPlay(episode)}
            >
              {isPlaying ? "Pause" : episode?.progress > 0 ? "Resume" : "Play"}
            </Button>

            {!episode?.isDownloaded && (
              <Button
                variant="outline"
                size="sm"
                iconName="Download"
                onClick={() => onDownload(episode)}
              />
            )}

            <Button
              variant="ghost"
              size="sm"
              iconName="Share2"
              onClick={() => onShare(episode)}
            />

            <Button
              variant="ghost"
              size="sm"
              iconName="MoreVertical"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EpisodeCard;