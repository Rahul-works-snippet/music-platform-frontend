import React from 'react';

const LibraryTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'playlists', label: 'Playlists', count: 12 },
    { id: 'liked', label: 'Liked Songs', count: 247 },
    { id: 'recent', label: 'Recently Played', count: 50 },
    { id: 'downloaded', label: 'Downloaded', count: 8 }
  ];

  return (
    <div className="border-b border-border overflow-x-auto scrollbar-thin">
      <div className="flex gap-2 px-4 md:px-6 lg:px-8 min-w-max">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => onTabChange(tab?.id)}
            className={`
              flex items-center gap-2 px-4 md:px-6 py-3 md:py-4 
              border-b-2 transition-smooth whitespace-nowrap
              ${activeTab === tab?.id
                ? 'border-primary text-primary font-semibold' :'border-transparent text-muted-foreground hover:text-foreground'
              }
            `}
          >
            <span className="text-sm md:text-base">{tab?.label}</span>
            <span className={`
              text-xs px-2 py-0.5 rounded-full
              ${activeTab === tab?.id
                ? 'bg-primary/10 text-primary' :'bg-muted text-muted-foreground'
              }
            `}>
              {tab?.count}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default LibraryTabs;