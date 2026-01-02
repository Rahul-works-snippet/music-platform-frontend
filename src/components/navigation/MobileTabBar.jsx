import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const MobileTabBar = () => {
  const location = useLocation();

  const tabItems = [
    {
      label: 'Library',
      path: '/library',
      icon: 'Library'
    },
    {
      label: 'Search',
      path: '/search-results',
      icon: 'Search'
    },
    {
      label: 'Podcasts',
      path: '/podcast-episodes',
      icon: 'Podcast'
    },
    {
      label: 'Playlists',
      path: '/playlist-details',
      icon: 'ListMusic'
    }
  ];

  const isActive = (path) => location?.pathname === path;

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-150">
      <div className="flex items-center justify-around h-16 px-2">
        {tabItems?.map((item) => (
          <Link
            key={item?.path}
            to={item?.path}
            className={`
              flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg
              min-w-16 transition-smooth
              ${isActive(item?.path)
                ? 'text-primary' :'text-muted-foreground active:scale-96'
              }
            `}
          >
            <Icon
              name={item?.icon}
              size={24}
              className={`${isActive(item?.path) ? 'scale-110' : ''} transition-smooth`}
            />
            <span className="text-xs font-medium caption truncate max-w-full">
              {item?.label}
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default MobileTabBar;