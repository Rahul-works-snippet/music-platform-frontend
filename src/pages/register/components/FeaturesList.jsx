import React from 'react';
import Icon from '../../../components/AppIcon';

const FeaturesList = () => {
  const features = [
    {
      icon: 'Music',
      title: 'Unlimited Music',
      description: 'Stream millions of songs from your favorite artists'
    },
    {
      icon: 'Podcast',
      title: 'Exclusive Podcasts',
      description: 'Access premium podcast content and episodes'
    },
    {
      icon: 'ListMusic',
      title: 'Custom Playlists',
      description: 'Create and share personalized playlists'
    },
    {
      icon: 'Smartphone',
      title: 'Multi-Device Sync',
      description: 'Listen seamlessly across all your devices'
    }
  ];

  return (
    <div className="space-y-4 md:space-y-5 lg:space-y-6">
      <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground text-center">
        Why Join StreamFlow?
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 lg:gap-5">
        {features?.map((feature, index) => (
          <div
            key={index}
            className="p-4 md:p-5 lg:p-6 bg-card border border-border rounded-lg hover:shadow-warm-md transition-smooth"
          >
            <div className="flex items-start gap-3 md:gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon name={feature?.icon} size={24} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm md:text-base lg:text-lg font-semibold text-foreground mb-1">
                  {feature?.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground">
                  {feature?.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturesList;