import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const RecommendedTutorials = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const recommendedTutorials = [
    {
      id: 1,
      title: "Perfect Your Basketball Free Throw",
      description: "Master the fundamentals of free throw shooting with proper form and technique",
      thumbnail: "https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=400",
      sport: "Basketball",
      difficulty: "Beginner",
      duration: "8 min",
      rating: 4.8,
      views: "12.5K",
      instructor: "Coach Mike Johnson"
    },
    {
      id: 2,
      title: "Soccer Ball Control Drills",
      description: "Improve your first touch and ball control with these essential drills",
      thumbnail: "https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=400",
      sport: "Soccer",
      difficulty: "Intermediate",
      duration: "12 min",
      rating: 4.9,
      views: "18.2K",
      instructor: "Maria Rodriguez"
    },
    {
      id: 3,
      title: "Tennis Serve Power & Accuracy",
      description: "Learn the biomechanics of a powerful and accurate tennis serve",
      thumbnail: "https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg?auto=compress&cs=tinysrgb&w=400",
      sport: "Tennis",
      difficulty: "Advanced",
      duration: "15 min",
      rating: 4.7,
      views: "9.8K",
      instructor: "David Chen"
    },
    {
      id: 4,
      title: "Swimming Freestyle Technique",
      description: "Perfect your freestyle stroke with proper breathing and body position",
      thumbnail: "https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=400",
      sport: "Swimming",
      difficulty: "Intermediate",
      duration: "10 min",
      rating: 4.6,
      views: "15.3K",
      instructor: "Sarah Williams"
    },
    {
      id: 5,
      title: "Volleyball Spike Training",
      description: "Master the attacking spike with timing and power techniques",
      thumbnail: "https://images.pexels.com/photos/1618200/pexels-photo-1618200.jpeg?auto=compress&cs=tinysrgb&w=400",
      sport: "Volleyball",
      difficulty: "Intermediate",
      duration: "11 min",
      rating: 4.8,
      views: "7.9K",
      instructor: "Alex Thompson"
    }
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-800';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(recommendedTutorials?.length / 2));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(recommendedTutorials?.length / 2)) % Math.ceil(recommendedTutorials?.length / 2));
  };

  const handleTutorialClick = (tutorial) => {
    navigate('/ai-generated-tutorial-viewer', { state: { tutorialId: tutorial?.id } });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Recommended for You</h2>
        <button
          onClick={() => navigate('/tutorial-library-discovery')}
          className="text-sm text-primary hover:text-primary/80 transition-smooth focus-ring rounded px-2 py-1"
        >
          View All
        </button>
      </div>
      {/* Desktop Carousel */}
      <div className="hidden md:block relative">
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {Array.from({ length: Math.ceil(recommendedTutorials?.length / 2) })?.map((_, slideIndex) => (
              <div key={slideIndex} className="w-full flex-shrink-0 grid grid-cols-2 gap-4">
                {recommendedTutorials?.slice(slideIndex * 2, slideIndex * 2 + 2)?.map((tutorial) => (
                  <div
                    key={tutorial?.id}
                    onClick={() => handleTutorialClick(tutorial)}
                    className="bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-smooth cursor-pointer group"
                  >
                    <div className="relative w-full h-32 rounded-lg overflow-hidden mb-3">
                      <Image
                        src={tutorial?.thumbnail}
                        alt={tutorial?.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Icon name="Play" size={24} color="white" />
                      </div>
                      <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        {tutorial?.duration}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(tutorial?.difficulty)}`}>
                          {tutorial?.difficulty}
                        </span>
                        <span className="text-xs text-muted-foreground">{tutorial?.sport}</span>
                      </div>

                      <h3 className="font-medium text-foreground line-clamp-2 group-hover:text-primary transition-smooth">
                        {tutorial?.title}
                      </h3>

                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {tutorial?.description}
                      </p>

                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Icon name="Star" size={12} className="text-yellow-500 fill-current" />
                          <span>{tutorial?.rating}</span>
                        </div>
                        <span>{tutorial?.views} views</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        {recommendedTutorials?.length > 2 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 w-8 h-8 bg-card border border-border rounded-full flex items-center justify-center hover:bg-muted transition-smooth focus-ring"
            >
              <Icon name="ChevronLeft" size={16} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 w-8 h-8 bg-card border border-border rounded-full flex items-center justify-center hover:bg-muted transition-smooth focus-ring"
            >
              <Icon name="ChevronRight" size={16} />
            </button>
          </>
        )}
      </div>
      {/* Mobile Horizontal Scroll */}
      <div className="md:hidden">
        <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
          {recommendedTutorials?.map((tutorial) => (
            <div
              key={tutorial?.id}
              onClick={() => handleTutorialClick(tutorial)}
              className="flex-shrink-0 w-64 bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-smooth cursor-pointer"
            >
              <div className="relative w-full h-32 rounded-lg overflow-hidden mb-3">
                <Image
                  src={tutorial?.thumbnail}
                  alt={tutorial?.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {tutorial?.duration}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(tutorial?.difficulty)}`}>
                    {tutorial?.difficulty}
                  </span>
                  <span className="text-xs text-muted-foreground">{tutorial?.sport}</span>
                </div>

                <h3 className="font-medium text-foreground line-clamp-2">
                  {tutorial?.title}
                </h3>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={12} className="text-yellow-500 fill-current" />
                    <span>{tutorial?.rating}</span>
                  </div>
                  <span>{tutorial?.views} views</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecommendedTutorials;