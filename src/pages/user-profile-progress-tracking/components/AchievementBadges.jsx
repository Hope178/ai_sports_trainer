import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AchievementBadges = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const achievements = [
    {
      id: 1,
      title: 'First Upload',
      description: 'Uploaded your first training video',
      icon: 'Upload',
      color: 'bg-primary',
      earned: true,
      earnedDate: '2025-07-15',
      category: 'milestone'
    },
    {
      id: 2,
      title: 'Week Warrior',
      description: 'Completed 7 consecutive days of training',
      icon: 'Calendar',
      color: 'bg-success',
      earned: true,
      earnedDate: '2025-08-01',
      category: 'streak'
    },
    {
      id: 3,
      title: 'Technique Master',
      description: 'Achieved 90+ technique score',
      icon: 'Target',
      color: 'bg-warning',
      earned: true,
      earnedDate: '2025-08-20',
      category: 'skill'
    },
    {
      id: 4,
      title: 'Tutorial Creator',
      description: 'Generated 10 AI tutorials',
      icon: 'BookOpen',
      color: 'bg-purple-500',
      earned: true,
      earnedDate: '2025-08-18',
      category: 'creation'
    },
    {
      id: 5,
      title: 'Strength Builder',
      description: 'Improved strength score by 20 points',
      icon: 'Dumbbell',
      color: 'bg-red-500',
      earned: true,
      earnedDate: '2025-08-10',
      category: 'improvement'
    },
    {
      id: 6,
      title: 'Social Sharer',
      description: 'Shared 5 tutorials with the community',
      icon: 'Share',
      color: 'bg-blue-500',
      earned: true,
      earnedDate: '2025-08-05',
      category: 'social'
    },
    {
      id: 7,
      title: 'Marathon Trainer',
      description: 'Complete 30 consecutive days of training',
      icon: 'Trophy',
      color: 'bg-yellow-500',
      earned: false,
      progress: 12,
      total: 30,
      category: 'streak'
    },
    {
      id: 8,
      title: 'Perfect Form',
      description: 'Achieve 95+ technique score',
      icon: 'Star',
      color: 'bg-indigo-500',
      earned: false,
      progress: 89,
      total: 95,
      category: 'skill'
    },
    {
      id: 9,
      title: 'Video Virtuoso',
      description: 'Upload 50 training videos',
      icon: 'Video',
      color: 'bg-pink-500',
      earned: false,
      progress: 23,
      total: 50,
      category: 'milestone'
    }
  ];

  const categories = [
    { value: 'all', label: 'All Badges' },
    { value: 'milestone', label: 'Milestones' },
    { value: 'streak', label: 'Streaks' },
    { value: 'skill', label: 'Skills' },
    { value: 'creation', label: 'Creation' },
    { value: 'improvement', label: 'Improvement' },
    { value: 'social', label: 'Social' }
  ];

  const filteredAchievements = selectedCategory === 'all' 
    ? achievements 
    : achievements?.filter(achievement => achievement?.category === selectedCategory);

  const earnedCount = achievements?.filter(a => a?.earned)?.length;
  const totalCount = achievements?.length;

  const handleShare = (achievement) => {
    // Mock share functionality
    console.log('Sharing achievement:', achievement?.title);
  };

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Achievement Progress</h3>
            <p className="text-muted-foreground">
              {earnedCount} of {totalCount} badges earned
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">{Math.round((earnedCount / totalCount) * 100)}%</div>
            <div className="text-sm text-muted-foreground">Complete</div>
          </div>
        </div>
        
        <div className="mt-4">
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-500"
              style={{ width: `${(earnedCount / totalCount) * 100}%` }}
            />
          </div>
        </div>
      </div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories?.map((category) => (
          <button
            key={category?.value}
            onClick={() => setSelectedCategory(category?.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-smooth focus-ring ${
              selectedCategory === category?.value
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
            }`}
          >
            {category?.label}
          </button>
        ))}
      </div>
      {/* Achievement Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAchievements?.map((achievement) => (
          <div
            key={achievement?.id}
            className={`bg-card border border-border rounded-lg p-6 transition-smooth hover:shadow-md ${
              achievement?.earned ? '' : 'opacity-75'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className={`w-12 h-12 ${achievement?.color} rounded-lg flex items-center justify-center ${
                  achievement?.earned ? '' : 'grayscale'
                }`}
              >
                <Icon 
                  name={achievement?.icon} 
                  size={24} 
                  color="white" 
                />
              </div>
              
              {achievement?.earned && (
                <button
                  onClick={() => handleShare(achievement)}
                  className="p-2 text-muted-foreground hover:text-foreground transition-smooth focus-ring rounded-lg"
                  title="Share achievement"
                >
                  <Icon name="Share" size={16} />
                </button>
              )}
            </div>

            <h4 className="font-semibold text-foreground mb-2">
              {achievement?.title}
            </h4>
            
            <p className="text-sm text-muted-foreground mb-4">
              {achievement?.description}
            </p>

            {achievement?.earned ? (
              <div className="flex items-center space-x-2">
                <Icon name="CheckCircle" size={16} className="text-success" />
                <span className="text-sm text-success font-medium">
                  Earned {new Date(achievement.earnedDate)?.toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="text-foreground font-medium">
                    {achievement?.progress}/{achievement?.total}
                  </span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${(achievement?.progress / achievement?.total) * 100}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {filteredAchievements?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Award" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No badges in this category</h3>
          <p className="text-muted-foreground">
            Try selecting a different category to view more achievements.
          </p>
        </div>
      )}
      {/* Recent Achievement Notification */}
      {earnedCount > 0 && (
        <div className="bg-gradient-to-r from-primary/10 to-success/10 border border-primary/20 rounded-lg p-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Trophy" size={24} color="white" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-foreground">Latest Achievement</h4>
              <p className="text-muted-foreground">
                You earned the "Technique Master" badge! Keep up the great work.
              </p>
            </div>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AchievementBadges;