import React from 'react';
import Icon from '../../../components/AppIcon';

const SearchTabs = ({ activeTab, onTabChange, resultCounts }) => {
  const tabs = [
    { id: 'all', label: 'All', icon: 'Search', count: resultCounts?.all },
    { id: 'music', label: 'Music', icon: 'Music', count: resultCounts?.music },
    { id: 'podcasts', label: 'Podcasts', icon: 'Podcast', count: resultCounts?.podcasts },
    { id: 'playlists', label: 'Playlists', icon: 'ListMusic', count: resultCounts?.playlists },
    { id: 'artists', label: 'Artists', icon: 'User', count: resultCounts?.artists }
  ];

  return (
    <div className="border-b border-border">
      <div className="flex overflow-x-auto scrollbar-thin">
        <div className="flex gap-1 p-1 min-w-max">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => onTabChange(tab?.id)}
              className={`
                flex items-center gap-2 px-4 py-3 rounded-lg transition-smooth
                whitespace-nowrap flex-shrink-0 min-w-0
                ${activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground shadow-warm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }
              `}
            >
              <Icon
                name={tab?.icon}
                size={20}
                className="flex-shrink-0"
              />
              <span className="font-medium text-sm md:text-base">
                {tab?.label}
              </span>
              {tab?.count > 0 && (
                <span className={`
                  px-2 py-0.5 rounded-full text-xs font-medium
                  ${activeTab === tab?.id
                    ? 'bg-primary-foreground/20 text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                  }
                `}>
                  {tab?.count > 999 ? '999+' : tab?.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchTabs;