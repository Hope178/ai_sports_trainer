import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const Breadcrumb = ({ items = [] }) => {
  const navigate = useNavigate();

  if (!items || items?.length === 0) {
    return null;
  }

  const handleNavigation = (path) => {
    if (path) {
      navigate(path);
    }
  };

  return (
    <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {items?.map((item, index) => (
          <li key={index} className="flex items-center space-x-2">
            {index > 0 && (
              <Icon name="ChevronRight" size={14} className="text-muted-foreground" />
            )}
            
            {item?.path && index < items?.length - 1 ? (
              <button
                onClick={() => handleNavigation(item?.path)}
                className="hover:text-foreground transition-smooth focus-ring rounded px-1 py-0.5 truncate max-w-32 sm:max-w-none"
                title={item?.label}
              >
                {item?.label}
              </button>
            ) : (
              <span 
                className={`truncate max-w-32 sm:max-w-none ${
                  index === items?.length - 1 ? 'text-foreground font-medium' : ''
                }`}
                title={item?.label}
              >
                {item?.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;