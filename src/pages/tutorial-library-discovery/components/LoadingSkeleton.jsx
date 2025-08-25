import React from 'react';

const LoadingSkeleton = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="bg-card border border-border rounded-lg overflow-hidden">
          {/* Thumbnail Skeleton */}
          <div className="aspect-video bg-muted animate-pulse" />
          
          {/* Content Skeleton */}
          <div className="p-4 space-y-3">
            {/* Category and Difficulty */}
            <div className="flex items-center justify-between">
              <div className="h-5 bg-muted rounded w-16 animate-pulse" />
              <div className="h-5 bg-muted rounded w-20 animate-pulse" />
            </div>
            
            {/* Title */}
            <div className="space-y-2">
              <div className="h-4 bg-muted rounded w-full animate-pulse" />
              <div className="h-4 bg-muted rounded w-3/4 animate-pulse" />
            </div>
            
            {/* Instructor */}
            <div className="h-3 bg-muted rounded w-1/2 animate-pulse" />
            
            {/* Stats */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }, (_, i) => (
                  <div key={i} className="w-3 h-3 bg-muted rounded animate-pulse" />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <div className="h-3 bg-muted rounded w-8 animate-pulse" />
                <div className="h-3 bg-muted rounded w-12 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;