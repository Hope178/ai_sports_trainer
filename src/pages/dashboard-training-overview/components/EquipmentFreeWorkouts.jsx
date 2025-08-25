import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const EquipmentFreeWorkouts = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  const workouts = [
    {
      id: 1,
      title: "Basketball Shooting Form",
      description: "Practice perfect shooting mechanics without a ball using visualization and muscle memory",
      thumbnail: "https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=400",
      difficulty: "Beginner",
      duration: "15 min",
      exercises: 5,
      sport: "Basketball",
      equipment: "None",
      benefits: ["Muscle Memory", "Form Correction", "Mental Training"]
    },
    {
      id: 2,
      title: "Soccer Footwork Drills",
      description: "Improve agility and ball control with bodyweight movements and shadow drills",
      thumbnail: "https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=400",
      difficulty: "Intermediate",
      duration: "20 min",
      exercises: 8,
      sport: "Soccer",
      equipment: "None",
      benefits: ["Agility", "Balance", "Coordination"]
    },
    {
      id: 3,
      title: "Tennis Serve Motion",
      description: "Master the kinetic chain of tennis serve through shadow practice and flexibility work",
      thumbnail: "https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg?auto=compress&cs=tinysrgb&w=400",
      difficulty: "Advanced",
      duration: "25 min",
      exercises: 6,
      sport: "Tennis",
      equipment: "None",
      benefits: ["Power Generation", "Flexibility", "Timing"]
    },
    {
      id: 4,
      title: "Swimming Stroke Technique",
      description: "Dry land training for stroke improvement focusing on rotation and arm mechanics",
      thumbnail: "https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=400",
      difficulty: "Intermediate",
      duration: "18 min",
      exercises: 7,
      sport: "Swimming",
      equipment: "None",
      benefits: ["Core Strength", "Rotation", "Endurance"]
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

  const nextWorkout = () => {
    setCurrentIndex((prev) => (prev + 1) % workouts?.length);
  };

  const prevWorkout = () => {
    setCurrentIndex((prev) => (prev - 1 + workouts?.length) % workouts?.length);
  };

  const handleWorkoutClick = (workout) => {
    navigate('/ai-generated-tutorial-viewer', { state: { workoutId: workout?.id, type: 'equipment-free' } });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Equipment-Free Workouts</h2>
          <p className="text-sm text-muted-foreground">Train anywhere, anytime</p>
        </div>
        <button
          onClick={() => navigate('/tutorial-library-discovery?filter=equipment-free')}
          className="text-sm text-primary hover:text-primary/80 transition-smooth focus-ring rounded px-2 py-1"
        >
          View All
        </button>
      </div>
      {/* Desktop Grid View */}
      <div className="hidden lg:grid lg:grid-cols-2 gap-4">
        {workouts?.slice(0, 2)?.map((workout) => (
          <div
            key={workout?.id}
            onClick={() => handleWorkoutClick(workout)}
            className="bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-smooth cursor-pointer group"
          >
            <div className="relative w-full h-32 rounded-lg overflow-hidden mb-4">
              <Image
                src={workout?.thumbnail}
                alt={workout?.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Icon name="Play" size={24} color="white" />
              </div>
              <div className="absolute top-2 left-2 bg-success text-white text-xs px-2 py-1 rounded-full">
                No Equipment
              </div>
              <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                {workout?.duration}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(workout?.difficulty)}`}>
                  {workout?.difficulty}
                </span>
                <span className="text-xs text-muted-foreground">{workout?.sport}</span>
              </div>

              <h3 className="font-medium text-foreground group-hover:text-primary transition-smooth">
                {workout?.title}
              </h3>

              <p className="text-sm text-muted-foreground line-clamp-2">
                {workout?.description}
              </p>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center space-x-1">
                    <Icon name="Target" size={12} />
                    <span>{workout?.exercises} exercises</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {workout?.benefits?.slice(0, 2)?.map((benefit, index) => (
                  <span key={index} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                    {benefit}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Mobile/Tablet Swipeable Cards */}
      <div className="lg:hidden">
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {workouts?.map((workout) => (
                <div
                  key={workout?.id}
                  className="w-full flex-shrink-0 px-2"
                >
                  <div
                    onClick={() => handleWorkoutClick(workout)}
                    className="bg-muted/30 rounded-lg p-4 hover:bg-muted/50 transition-smooth cursor-pointer"
                  >
                    <div className="relative w-full h-40 rounded-lg overflow-hidden mb-4">
                      <Image
                        src={workout?.thumbnail}
                        alt={workout?.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 bg-success text-white text-xs px-2 py-1 rounded-full">
                        No Equipment
                      </div>
                      <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        {workout?.duration}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(workout?.difficulty)}`}>
                          {workout?.difficulty}
                        </span>
                        <span className="text-xs text-muted-foreground">{workout?.sport}</span>
                      </div>

                      <h3 className="font-medium text-foreground">
                        {workout?.title}
                      </h3>

                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {workout?.description}
                      </p>

                      <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                        <span className="flex items-center space-x-1">
                          <Icon name="Target" size={12} />
                          <span>{workout?.exercises} exercises</span>
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {workout?.benefits?.map((benefit, index) => (
                          <span key={index} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                            {benefit}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center space-x-2 mt-4">
            {workouts?.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-smooth ${
                  index === currentIndex ? 'bg-primary' : 'bg-muted-foreground/30'
                }`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevWorkout}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-2 w-8 h-8 bg-card border border-border rounded-full flex items-center justify-center hover:bg-muted transition-smooth focus-ring"
          >
            <Icon name="ChevronLeft" size={16} />
          </button>
          <button
            onClick={nextWorkout}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-2 w-8 h-8 bg-card border border-border rounded-full flex items-center justify-center hover:bg-muted transition-smooth focus-ring"
          >
            <Icon name="ChevronRight" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default EquipmentFreeWorkouts;