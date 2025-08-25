import React from 'react';
import Icon from '../../../components/AppIcon';

const FilterChips = ({ activeFilters, onRemoveFilter, onClearAll }) => {
  if (!activeFilters || activeFilters?.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center gap-2 px-4 lg:px-6 py-3 bg-muted/50 border-b border-border overflow-x-auto scrollbar-hide">
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-sm text-muted-foreground whitespace-nowrap">
          Active filters ({activeFilters?.length}):
        </span>
        
        <div className="flex items-center gap-2">
          {activeFilters?.map((filter, index) => (
            <div
              key={index}
              className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm whitespace-nowrap"
            >
              <span>{filter?.label}</span>
              <button
                onClick={() => onRemoveFilter(filter)}
                className="hover:bg-primary/20 rounded-full p-0.5 transition-smooth"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          ))}
        </div>
        
        {activeFilters?.length > 1 && (
          <button
            onClick={onClearAll}
            className="text-sm text-muted-foreground hover:text-foreground transition-smooth whitespace-nowrap ml-2"
          >
            Clear all
          </button>
        )}
      </div>
    </div>
  );
};

export default FilterChips;