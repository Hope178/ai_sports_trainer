import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const PrimaryNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/dashboard-training-overview',
      icon: 'BarChart3',
      tooltip: 'Training overview and progress'
    },
    {
      label: 'Create',
      path: '/video-upload-analysis',
      icon: 'Upload',
      tooltip: 'Upload and analyze videos'
    },
    {
      label: 'Discover',
      path: '/tutorial-library-discovery',
      icon: 'BookOpen',
      tooltip: 'Browse tutorial library'
    },
    {
      label: 'Profile',
      path: '/user-profile-progress-tracking',
      icon: 'User',
      tooltip: 'Profile and progress tracking'
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const isActive = (path) => {
    return location?.pathname === path;
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:block sticky top-16 z-40 bg-card border-b border-border">
        <div className="flex items-center justify-center px-4 lg:px-6">
          <div className="flex space-x-1">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`
                  relative flex items-center space-x-2 px-4 py-3 rounded-lg transition-smooth focus-ring
                  ${isActive(item?.path)
                    ? 'text-primary bg-primary/10 border-b-2 border-primary' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }
                `}
                title={item?.tooltip}
              >
                <Icon
                  name={item?.icon}
                  size={18}
                  className={isActive(item?.path) ? 'text-primary' : ''}
                />
                <span className="text-sm font-medium">{item?.label}</span>
                
                {isActive(item?.path) && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>
      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border">
        <div className="flex items-center justify-around px-2 py-2">
          {navigationItems?.map((item) => (
            <button
              key={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`
                relative flex flex-col items-center justify-center p-2 rounded-lg transition-smooth focus-ring min-w-0 flex-1
                ${isActive(item?.path)
                  ? 'text-primary' :'text-muted-foreground hover:text-foreground'
                }
              `}
              title={item?.tooltip}
            >
              <Icon
                name={item?.icon}
                size={20}
                className={`mb-1 ${isActive(item?.path) ? 'text-primary' : ''}`}
              />
              <span className={`text-xs font-medium truncate ${isActive(item?.path) ? 'text-primary' : ''}`}>
                {item?.label}
              </span>
              
              {isActive(item?.path) && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-primary rounded-full" />
              )}
            </button>
          ))}
        </div>
      </nav>
    </>
  );
};

export default PrimaryNavigation;