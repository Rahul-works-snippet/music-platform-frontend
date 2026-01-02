import React from 'react';
import Icon from '../../../components/AppIcon';

const SubscriptionStats = ({ stats }) => {
  const statItems = [
    {
      icon: 'ListMusic',
      label: 'Total Episodes',
      value: stats?.totalEpisodes,
      color: 'text-primary'
    },
    {
      icon: 'Play',
      label: 'Played',
      value: stats?.playedEpisodes,
      color: 'text-success'
    },
    {
      icon: 'Download',
      label: 'Downloaded',
      value: stats?.downloadedEpisodes,
      color: 'text-secondary'
    },
    {
      icon: 'Clock',
      label: 'Total Duration',
      value: stats?.totalDuration,
      color: 'text-accent'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-5 lg:p-6">
      <h2 className="text-lg md:text-xl font-semibold text-foreground mb-4 md:mb-6">
        Your Statistics
      </h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
        {statItems?.map((item, index) => (
          <div key={index} className="text-center">
            <div className={`w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 mx-auto mb-2 md:mb-3 rounded-full bg-muted flex items-center justify-center ${item?.color}`}>
              <Icon name={item?.icon} size={24} />
            </div>
            <p className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-1">
              {item?.value}
            </p>
            <p className="text-xs md:text-sm text-muted-foreground">
              {item?.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubscriptionStats;