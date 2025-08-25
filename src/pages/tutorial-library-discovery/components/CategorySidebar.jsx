import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CategorySidebar = ({ categories, selectedCategory, onCategorySelect, isOpen, onToggle }) => {
  const [expandedCategories, setExpandedCategories] = useState(new Set(['basketball', 'football']));

  const toggleCategory = (categoryId) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded?.has(categoryId)) {
      newExpanded?.delete(categoryId);
    } else {
      newExpanded?.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  const handleCategorySelect = (category, subcategory = null) => {
    onCategorySelect(category, subcategory);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      {/* Sidebar */}
      <div className={`
        fixed lg:sticky top-16 left-0 h-[calc(100vh-4rem)] w-80 bg-card border-r border-border z-50 lg:z-auto
        transform transition-transform duration-300 lg:transform-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        overflow-y-auto scrollbar-thin
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border lg:hidden">
          <h2 className="text-lg font-semibold text-foreground">Categories</h2>
          <button
            onClick={onToggle}
            className="p-2 hover:bg-muted rounded-lg transition-smooth"
          >
            <Icon name="X" size={20} />
          </button>
        </div>
        
        {/* Categories */}
        <div className="p-4">
          <div className="space-y-2">
            {/* All Categories */}
            <button
              onClick={() => handleCategorySelect(null)}
              className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-smooth ${
                !selectedCategory ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon name="Grid3X3" size={18} />
                <span className="font-medium">All Categories</span>
              </div>
              <span className="text-sm opacity-70">2,847</span>
            </button>
            
            {/* Category List */}
            {categories?.map((category) => (
              <div key={category?.id} className="space-y-1">
                <button
                  onClick={() => toggleCategory(category?.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-smooth ${
                    selectedCategory === category?.id ? 'bg-primary/10 text-primary' : 'hover:bg-muted'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon name={category?.icon} size={18} />
                    <span className="font-medium">{category?.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{category?.count}</span>
                    <Icon
                      name="ChevronDown"
                      size={16}
                      className={`transition-transform ${
                        expandedCategories?.has(category?.id) ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>
                
                {/* Subcategories */}
                {expandedCategories?.has(category?.id) && category?.subcategories && (
                  <div className="ml-6 space-y-1">
                    {category?.subcategories?.map((sub) => (
                      <button
                        key={sub?.id}
                        onClick={() => handleCategorySelect(category?.id, sub?.id)}
                        className="w-full flex items-center justify-between p-2 rounded-md text-left text-sm hover:bg-muted transition-smooth"
                      >
                        <span>{sub?.name}</span>
                        <span className="text-muted-foreground">{sub?.count}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default CategorySidebar;