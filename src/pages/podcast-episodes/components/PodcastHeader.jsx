import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PodcastHeader = ({ podcast, isSubscribed, onSubscribe }) => {
  const [showFullDescription, setShowFullDescription] = useState(false);

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 lg:p-8">
      <div className="flex flex-col lg:flex-row gap-4 md:gap-6 lg:gap-8">
        <div className="w-full lg:w-48 xl:w-56 flex-shrink-0">
          <div className="aspect-square rounded-lg overflow-hidden shadow-warm-md">
            <Image
              src={podcast?.artwork}
              alt={podcast?.artworkAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-3 md:mb-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
                {podcast?.title}
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                By {podcast?.author}
              </p>
            </div>
            <Button
              variant={isSubscribed ? "secondary" : "default"}
              size="default"
              iconName={isSubscribed ? "Check" : "Plus"}
              iconPosition="left"
              onClick={onSubscribe}
              className="flex-shrink-0"
            >
              {isSubscribed ? "Subscribed" : "Subscribe"}
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-4 md:mb-6">
            <div className="flex items-center gap-2 text-sm md:text-base text-muted-foreground">
              <Icon name="Calendar" size={16} className="flex-shrink-0" />
              <span>{podcast?.lastUpdated}</span>
            </div>
            <div className="flex items-center gap-2 text-sm md:text-base text-muted-foreground">
              <Icon name="ListMusic" size={16} className="flex-shrink-0" />
              <span>{podcast?.episodeCount} episodes</span>
            </div>
            <div className="flex items-center gap-2 text-sm md:text-base text-muted-foreground">
              <Icon name="Users" size={16} className="flex-shrink-0" />
              <span>{podcast?.subscribers} subscribers</span>
            </div>
          </div>

          <div className="mb-4 md:mb-6">
            <p className={`text-sm md:text-base text-foreground leading-relaxed ${!showFullDescription ? 'line-clamp-3' : ''}`}>
              {podcast?.description}
            </p>
            <button
              onClick={() => setShowFullDescription(!showFullDescription)}
              className="text-sm md:text-base text-primary hover:underline mt-2 transition-smooth"
            >
              {showFullDescription ? "Show less" : "Show more"}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {podcast?.categories?.map((category, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-muted text-muted-foreground text-xs md:text-sm rounded-full"
              >
                {category}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PodcastHeader;