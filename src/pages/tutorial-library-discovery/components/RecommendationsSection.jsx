import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const RecommendationsSection = ({ recommendations }) => {
  const navigate = useNavigate();

  const handleTutorialClick = (tutorialId) => {
    navigate('/ai-generated-tutorial-viewer', { state: { tutorialId } });
  };

  if (!recommendations || recommendations?.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="Sparkles" size={20} className="text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Recommended for You</h2>
        </div>
        <button className="text-sm text-primary hover:text-primary/80 transition-smooth">
          View All
        </button>
      </div>
      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
        {recommendations?.map((tutorial) => (
          <div
            key={tutorial?.id}
            className="flex-shrink-0 w-72 bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
            onClick={() => handleTutorialClick(tutorial?.id)}
          >
            {/* Thumbnail */}
            <div className="relative aspect-video overflow-hidden">
              <Image
                src={tutorial?.thumbnail}
                alt={tutorial?.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
              
              {/* AI Badge */}
              <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium flex items-center gap-1">
                <Icon name="Sparkles" size={12} />
                AI Pick
              </div>
              
              {/* Duration */}
              <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                {tutorial?.duration}
              </div>
            </div>
            
            {/* Content */}
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                  {tutorial?.category}
                </span>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Icon
                      key={i}
                      name="Star"
                      size={10}
                      className={i < Math.floor(tutorial?.rating) ? 'text-warning fill-current' : 'text-muted-foreground'}
                    />
                  ))}
                  <span className="text-xs text-muted-foreground ml-1">({tutorial?.reviews})</span>
                </div>
              </div>
              
              <h3 className="font-medium text-foreground mb-1 line-clamp-2">
                {tutorial?.title}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-2">
                by {tutorial?.instructor}
              </p>
              
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{tutorial?.matchReason}</span>
                <div className="flex items-center gap-1">
                  <Icon name="Eye" size={10} />
                  <span>{tutorial?.views}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendationsSection;