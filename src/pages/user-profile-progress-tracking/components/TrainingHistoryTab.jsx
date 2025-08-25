import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const TrainingHistoryTab = () => {
  const [filterSport, setFilterSport] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date');

  const sportOptions = [
    { value: 'all', label: 'All Sports' },
    { value: 'basketball', label: 'Basketball' },
    { value: 'soccer', label: 'Soccer' },
    { value: 'tennis', label: 'Tennis' },
    { value: 'volleyball', label: 'Volleyball' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'video_upload', label: 'Video Uploads' },
    { value: 'tutorial_generated', label: 'Generated Tutorials' },
    { value: 'exercise_completed', label: 'Completed Exercises' },
    { value: 'tutorial_viewed', label: 'Viewed Tutorials' }
  ];

  const sortOptions = [
    { value: 'date', label: 'Date (Newest)' },
    { value: 'date_asc', label: 'Date (Oldest)' },
    { value: 'score', label: 'Score (Highest)' },
    { value: 'duration', label: 'Duration (Longest)' }
  ];

  const trainingHistory = [
    {
      id: 1,
      type: 'video_upload',
      title: 'Basketball Free Throw Practice',
      sport: 'basketball',
      date: '2025-08-25',
      time: '14:30',
      duration: '12:45',
      score: 89,
      thumbnail: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=300&fit=crop',
      status: 'completed',
      improvements: ['Follow-through consistency', 'Arc trajectory'],
      tutorialGenerated: true
    },
    {
      id: 2,
      type: 'tutorial_generated',
      title: 'Perfect Your Free Throw Technique',
      sport: 'basketball',
      date: '2025-08-25',
      time: '14:45',
      duration: '8:30',
      score: 92,
      thumbnail: 'https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=400&h=300&fit=crop',
      status: 'completed',
      steps: 8,
      viewed: true
    },
    {
      id: 3,
      type: 'exercise_completed',
      title: 'Soccer Dribbling Drills',
      sport: 'soccer',
      date: '2025-08-24',
      time: '16:20',
      duration: '25:15',
      score: 85,
      thumbnail: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=300&fit=crop',
      status: 'completed',
      exercises: 5,
      completed: 5
    },
    {
      id: 4,
      type: 'video_upload',
      title: 'Tennis Backhand Analysis',
      sport: 'tennis',
      date: '2025-08-23',
      time: '10:15',
      duration: '15:30',
      score: 78,
      thumbnail: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=400&h=300&fit=crop',
      status: 'processing',
      improvements: ['Grip adjustment', 'Body rotation'],
      tutorialGenerated: false
    },
    {
      id: 5,
      type: 'tutorial_viewed',
      title: 'Volleyball Spike Technique',
      sport: 'volleyball',
      date: '2025-08-22',
      time: '19:45',
      duration: '12:20',
      score: null,
      thumbnail: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400&h=300&fit=crop',
      status: 'completed',
      progress: 100,
      bookmarked: true
    },
    {
      id: 6,
      type: 'video_upload',
      title: 'Basketball Layup Sequence',
      sport: 'basketball',
      date: '2025-08-21',
      time: '15:30',
      duration: '18:45',
      score: 91,
      thumbnail: 'https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=400&h=300&fit=crop',
      status: 'completed',
      improvements: ['Approach angle', 'Release timing'],
      tutorialGenerated: true
    }
  ];

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video_upload': return 'Upload';
      case 'tutorial_generated': return 'BookOpen';
      case 'exercise_completed': return 'CheckCircle';
      case 'tutorial_viewed': return 'Play';
      default: return 'Activity';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'video_upload': return 'Video Upload';
      case 'tutorial_generated': return 'Tutorial Generated';
      case 'exercise_completed': return 'Exercise Completed';
      case 'tutorial_viewed': return 'Tutorial Viewed';
      default: return 'Activity';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success';
      case 'processing': return 'text-warning';
      case 'failed': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const filteredHistory = trainingHistory?.filter(item => {
    const matchesSport = filterSport === 'all' || item?.sport === filterSport;
    const matchesType = filterType === 'all' || item?.type === filterType;
    const matchesSearch = searchQuery === '' || 
      item?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    
    return matchesSport && matchesType && matchesSearch;
  });

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Filters and Search */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Select
            label="Sport"
            options={sportOptions}
            value={filterSport}
            onChange={setFilterSport}
          />
          
          <Select
            label="Type"
            options={typeOptions}
            value={filterType}
            onChange={setFilterType}
          />
          
          <Select
            label="Sort By"
            options={sortOptions}
            value={sortBy}
            onChange={setSortBy}
          />
          
          <Input
            label="Search"
            type="search"
            placeholder="Search activities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
          />
        </div>
      </div>
      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-foreground">47</div>
          <div className="text-sm text-muted-foreground">Total Sessions</div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-foreground">23.5h</div>
          <div className="text-sm text-muted-foreground">Training Time</div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-foreground">18</div>
          <div className="text-sm text-muted-foreground">Tutorials Created</div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-foreground">87</div>
          <div className="text-sm text-muted-foreground">Avg Score</div>
        </div>
      </div>
      {/* History List */}
      <div className="space-y-4">
        {filteredHistory?.map((item) => (
          <div key={item?.id} className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-smooth">
            <div className="flex items-start space-x-4">
              {/* Thumbnail */}
              <div className="w-20 h-16 sm:w-24 sm:h-18 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                <Image
                  src={item?.thumbnail}
                  alt={item?.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <Icon 
                        name={getTypeIcon(item?.type)} 
                        size={16} 
                        className="text-primary flex-shrink-0" 
                      />
                      <span className="text-xs text-muted-foreground uppercase tracking-wide">
                        {getTypeLabel(item?.type)}
                      </span>
                      <span className="text-xs text-muted-foreground capitalize">
                        • {item?.sport}
                      </span>
                    </div>
                    
                    <h4 className="font-semibold text-foreground truncate mb-1">
                      {item?.title}
                    </h4>
                    
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>{formatDate(item?.date)} at {item?.time}</span>
                      <span>Duration: {item?.duration}</span>
                      {item?.score && (
                        <span className="text-primary font-medium">Score: {item?.score}</span>
                      )}
                    </div>
                  </div>

                  {/* Status and Actions */}
                  <div className="flex items-center space-x-2 ml-4">
                    <span className={`text-sm font-medium ${getStatusColor(item?.status)}`}>
                      {item?.status === 'completed' && <Icon name="CheckCircle" size={16} />}
                      {item?.status === 'processing' && <Icon name="Clock" size={16} />}
                      {item?.status === 'failed' && <Icon name="AlertCircle" size={16} />}
                    </span>
                    
                    <div className="flex space-x-1">
                      {item?.bookmarked && (
                        <Icon name="Bookmark" size={16} className="text-warning" />
                      )}
                      
                      <button className="p-1 text-muted-foreground hover:text-foreground transition-smooth focus-ring rounded">
                        <Icon name="MoreHorizontal" size={16} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                {item?.improvements && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {item?.improvements?.map((improvement, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-primary/10 text-primary"
                      >
                        {improvement}
                      </span>
                    ))}
                  </div>
                )}

                {item?.type === 'tutorial_generated' && (
                  <div className="mt-2 text-sm text-muted-foreground">
                    {item?.steps} steps • {item?.viewed ? 'Viewed' : 'Not viewed yet'}
                  </div>
                )}

                {item?.type === 'exercise_completed' && (
                  <div className="mt-2 text-sm text-muted-foreground">
                    {item?.completed}/{item?.exercises} exercises completed
                  </div>
                )}

                {item?.type === 'tutorial_viewed' && item?.progress && (
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="text-foreground">{item?.progress}%</span>
                    </div>
                    <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${item?.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-2 mt-4 pt-4 border-t border-border">
              {item?.type === 'video_upload' && item?.tutorialGenerated && (
                <Button variant="outline" size="sm">
                  View Tutorial
                </Button>
              )}
              
              {item?.type === 'tutorial_generated' && (
                <Button variant="outline" size="sm">
                  Practice Again
                </Button>
              )}
              
              {item?.status === 'completed' && (
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              )}
              
              <Button variant="ghost" size="sm">
                <Icon name="Share" size={14} />
              </Button>
            </div>
          </div>
        ))}
      </div>
      {filteredHistory?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Activity" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No training history found</h3>
          <p className="text-muted-foreground mb-4">
            {searchQuery || filterSport !== 'all' || filterType !== 'all' ?'Try adjusting your filters or search terms.' :'Start training to see your activity history here.'}
          </p>
          <Button variant="outline">
            Clear Filters
          </Button>
        </div>
      )}
      {/* Load More */}
      {filteredHistory?.length > 0 && (
        <div className="text-center">
          <Button variant="outline">
            Load More History
          </Button>
        </div>
      )}
    </div>
  );
};

export default TrainingHistoryTab;