import React from 'react';
import Icon from '../../../components/AppIcon';

const CategoryTabs = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="border-b border-border mb-6">
      <div className="flex overflow-x-auto scrollbar-hide">
        <button
          onClick={() => onCategoryChange(null)}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-smooth ${
            !activeCategory
              ? 'text-primary border-primary' :'text-muted-foreground border-transparent hover:text-foreground'
          }`}
        >
          <Icon name="Grid3X3" size={16} />
          All Sports
        </button>
        
        {categories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => onCategoryChange(category?.id)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-smooth ${
              activeCategory === category?.id
                ? 'text-primary border-primary' :'text-muted-foreground border-transparent hover:text-foreground'
            }`}
          >
            <Icon name={category?.icon} size={16} />
            {category?.name}
            <span className="text-xs bg-muted text-muted-foreground px-1.5 py-0.5 rounded">
              {category?.count}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryTabs;