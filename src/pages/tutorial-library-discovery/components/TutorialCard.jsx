import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TutorialCard = ({ tutorial, onBookmark }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(tutorial?.isBookmarked || false);
  const navigate = useNavigate();

  const handleBookmark = (e) => {
    e?.stopPropagation();
    setIsBookmarked(!isBookmarked);
    onBookmark(tutorial?.id, !isBookmarked);
  };

  const handleCardClick = () => {
    navigate('/ai-generated-tutorial-viewer', { state: { tutorialId: tutorial?.id } });
  };

  const getDifficultyColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'beginner':
        return 'text-success bg-success/10';
      case 'intermediate':
        return 'text-warning bg-warning/10';
      case 'advanced':
        return 'text-error bg-error/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Icon
        key={i}
        name={i < Math.floor(rating) ? 'Star' : 'Star'}
        size={12}
        className={i < Math.floor(rating) ? 'text-warning fill-current' : 'text-muted-foreground'}
      />
    ));
  };

  return (
    <div
      className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={tutorial?.thumbnail}
          alt={tutorial?.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
          {tutorial?.duration}
        </div>
        
        {/* Bookmark Button */}
        <button
          onClick={handleBookmark}
          className="absolute top-2 right-2 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-smooth"
        >
          <Icon
            name={isBookmarked ? 'Bookmark' : 'Bookmark'}
            size={16}
            className={isBookmarked ? 'text-warning fill-current' : 'text-white'}
          />
        </button>
        
        {/* Play Button Overlay */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
              <Icon name="Play" size={20} className="text-primary ml-1" />
            </div>
          </div>
        )}
      </div>
      {/* Content */}
      <div className="p-4">
        {/* Category and Difficulty */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
            {tutorial?.category}
          </span>
          <span className={`text-xs font-medium px-2 py-1 rounded ${getDifficultyColor(tutorial?.difficulty)}`}>
            {tutorial?.difficulty}
          </span>
        </div>
        
        {/* Title */}
        <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-smooth">
          {tutorial?.title}
        </h3>
        
        {/* Instructor */}
        <p className="text-sm text-muted-foreground mb-3">
          by {tutorial?.instructor}
        </p>
        
        {/* Stats */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            {renderStars(tutorial?.rating)}
            <span className="ml-1">({tutorial?.reviews})</span>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Icon name="Eye" size={12} />
              <span>{tutorial?.views}</span>
            </div>
            
            <div className="flex items-center gap-1">
              <Icon name="Clock" size={12} />
              <span>{tutorial?.createdAt}</span>
            </div>
          </div>
        </div>
        
        {/* Equipment Required */}
        {tutorial?.equipment && tutorial?.equipment?.length > 0 && (
          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Icon name="Package" size={12} />
              <span>Equipment: {tutorial?.equipment?.join(', ')}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TutorialCard;