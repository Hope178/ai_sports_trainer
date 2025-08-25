import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const SortDropdown = ({ currentSort, onSortChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const sortOptions = [
    { value: 'relevance', label: 'Most Relevant', icon: 'Target' },
    { value: 'popularity', label: 'Most Popular', icon: 'TrendingUp' },
    { value: 'newest', label: 'Newest First', icon: 'Clock' },
    { value: 'rating', label: 'Highest Rated', icon: 'Star' },
    { value: 'duration-short', label: 'Shortest First', icon: 'Timer' },
    { value: 'duration-long', label: 'Longest First', icon: 'Timer' }
  ];

  const currentOption = sortOptions?.find(option => option?.value === currentSort) || sortOptions?.[0];

  const handleSortSelect = (sortValue) => {
    onSortChange(sortValue);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-lg hover:bg-muted transition-smooth focus-ring"
      >
        <Icon name={currentOption?.icon} size={16} />
        <span className="text-sm font-medium hidden sm:block">{currentOption?.label}</span>
        <span className="text-sm font-medium sm:hidden">Sort</span>
        <Icon
          name="ChevronDown"
          size={16}
          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-elevated z-50 py-2">
            {sortOptions?.map((option) => (
              <button
                key={option?.value}
                onClick={() => handleSortSelect(option?.value)}
                className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-smooth ${
                  currentSort === option?.value
                    ? 'text-primary bg-primary/10' :'text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={option?.icon} size={16} />
                <span>{option?.label}</span>
                {currentSort === option?.value && (
                  <Icon name="Check" size={14} className="ml-auto" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default SortDropdown;