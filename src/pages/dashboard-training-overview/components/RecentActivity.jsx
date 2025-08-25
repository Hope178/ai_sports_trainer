import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const RecentActivity = () => {
  const navigate = useNavigate();

  const recentVideos = [
    {
      id: 1,
      title: "Basketball Free Throw Practice",
      thumbnail: "https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=400",
      uploadDate: "2025-08-23",
      status: "completed",
      sport: "Basketball",
      duration: "2:34",
      analysisScore: 87
    },
    {
      id: 2,
      title: "Soccer Penalty Kicks",
      thumbnail: "https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=400",
      uploadDate: "2025-08-22",
      status: "processing",
      sport: "Soccer",
      duration: "1:45",
      analysisScore: null
    },
    {
      id: 3,
      title: "Tennis Serve Technique",
      thumbnail: "https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg?auto=compress&cs=tinysrgb&w=400",
      uploadDate: "2025-08-21",
      status: "completed",
      sport: "Tennis",
      duration: "3:12",
      analysisScore: 92
    },
    {
      id: 4,
      title: "Swimming Freestyle Stroke",
      thumbnail: "https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=400",
      uploadDate: "2025-08-20",
      status: "completed",
      sport: "Swimming",
      duration: "4:28",
      analysisScore: 78
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return { icon: 'CheckCircle', color: 'text-success' };
      case 'processing':
        return { icon: 'Loader', color: 'text-warning animate-spin' };
      case 'error':
        return { icon: 'AlertCircle', color: 'text-error' };
      default:
        return { icon: 'Clock', color: 'text-muted-foreground' };
    }
  };

  const handleVideoClick = (video) => {
    if (video?.status === 'completed') {
      navigate('/ai-generated-tutorial-viewer', { state: { videoId: video?.id } });
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(today - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    return date?.toLocaleDateString();
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
        <button
          onClick={() => navigate('/video-upload-analysis')}
          className="text-sm text-primary hover:text-primary/80 transition-smooth focus-ring rounded px-2 py-1"
        >
          View All
        </button>
      </div>
      <div className="space-y-4">
        {recentVideos?.map((video) => {
          const statusInfo = getStatusIcon(video?.status);
          
          return (
            <div
              key={video?.id}
              onClick={() => handleVideoClick(video)}
              className={`flex items-center space-x-4 p-3 rounded-lg border border-border hover:bg-muted/50 transition-smooth ${
                video?.status === 'completed' ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                <Image
                  src={video?.thumbnail}
                  alt={video?.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <Icon name="Play" size={16} color="white" />
                </div>
                <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1 rounded">
                  {video?.duration}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-medium text-foreground truncate">{video?.title}</h3>
                  <Icon name={statusInfo?.icon} size={16} className={statusInfo?.color} />
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span className="flex items-center space-x-1">
                    <Icon name="Calendar" size={12} />
                    <span>{formatDate(video?.uploadDate)}</span>
                  </span>
                  
                  <span className="flex items-center space-x-1">
                    <Icon name="Tag" size={12} />
                    <span>{video?.sport}</span>
                  </span>
                  
                  {video?.analysisScore && (
                    <span className="flex items-center space-x-1">
                      <Icon name="Target" size={12} />
                      <span>{video?.analysisScore}% accuracy</span>
                    </span>
                  )}
                </div>
              </div>
              {video?.status === 'completed' && (
                <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentActivity;