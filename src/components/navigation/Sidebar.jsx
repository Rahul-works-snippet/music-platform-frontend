import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Sidebar = ({ isCollapsed = false }) => {
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navigationItems = [
    {
      label: 'Library',
      path: '/library',
      icon: 'Library',
      tooltip: 'Your personal music collection'
    },
    {
      label: 'Search',
      path: '/search-results',
      icon: 'Search',
      tooltip: 'Discover new music and podcasts'
    },
    {
      label: 'Podcasts',
      path: '/podcast-episodes',
      icon: 'Podcast',
      tooltip: 'Browse and manage podcasts'
    },
    {
      label: 'Playlists',
      path: '/playlist-details',
      icon: 'ListMusic',
      tooltip: 'Create and organize playlists'
    }
  ];

  const isActive = (path) => location?.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  return (
    <>
      <button
        onClick={toggleMobileMenu}
        className="fixed top-4 left-4 z-50 lg:hidden w-12 h-12 rounded-lg bg-card border border-border flex items-center justify-center transition-smooth hover:bg-muted"
        aria-label="Toggle navigation menu"
      >
        <Icon name={isMobileOpen ? 'X' : 'Menu'} size={24} />
      </button>
      <aside
        className={`
          fixed top-0 left-0 h-full bg-card border-r border-border z-100
          transition-smooth
          ${isCollapsed ? 'w-20' : 'w-60'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full">
          <div className="sidebar-header">
            <div className="sidebar-logo">
              <Icon name="Music" size={24} className="sidebar-logo-icon" />
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <h1 className="text-lg font-semibold text-foreground truncate">
                  StreamFlow
                </h1>
              </div>
            )}
          </div>

          <nav className="flex-1 overflow-y-auto scrollbar-thin py-6">
            <ul className="space-y-2 px-3">
              {navigationItems?.map((item) => (
                <li key={item?.path}>
                  <Link
                    to={item?.path}
                    onClick={() => setIsMobileOpen(false)}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-lg
                      transition-smooth group relative
                      ${isActive(item?.path)
                        ? 'bg-primary text-primary-foreground shadow-warm'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }
                      ${isCollapsed ? 'justify-center' : ''}
                    `}
                    title={isCollapsed ? item?.tooltip : ''}
                  >
                    <Icon
                      name={item?.icon}
                      size={24}
                      className={`flex-shrink-0 ${
                        isActive(item?.path) ? '' : 'group-hover:scale-110 transition-smooth'
                      }`}
                    />
                    {!isCollapsed && (
                      <span className="font-medium text-base truncate">
                        {item?.label}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="p-4 border-t border-border">
            <div
              className={`
                flex items-center gap-3 px-4 py-3 rounded-lg
                bg-muted/50 text-muted-foreground
                ${isCollapsed ? 'justify-center' : ''}
              `}
            >
              <Icon name="User" size={24} className="flex-shrink-0" />
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    Music Lover
                  </p>
                  <p className="text-xs truncate">Premium Member</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-background z-50 lg:hidden"
          onClick={toggleMobileMenu}
        />
      )}
      <div className="hidden lg:block fixed bottom-0 left-0 lg:left-60 right-0" style={{ height: '80px' }} />
    </>
  );
};

export default Sidebar;