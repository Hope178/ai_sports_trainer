import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = () => {
  const navigate = useNavigate();
  const [isDragOver, setIsDragOver] = useState(false);

  const quickActionItems = [
    {
      id: 1,
      title: "Upload Video",
      description: "Analyze your training footage",
      icon: "Upload",
      color: "bg-primary",
      action: () => navigate('/video-upload-analysis')
    },
    {
      id: 2,
      title: "Browse Tutorials",
      description: "Discover new techniques",
      icon: "BookOpen",
      color: "bg-green-500",
      action: () => navigate('/tutorial-library-discovery')
    },
    {
      id: 3,
      title: "View Progress",
      description: "Track your improvements",
      icon: "BarChart3",
      color: "bg-purple-500",
      action: () => navigate('/user-profile-progress-tracking')
    }
  ];

  const handleDragOver = (e) => {
    e?.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e?.dataTransfer?.files);
    const videoFiles = files?.filter(file => file?.type?.startsWith('video/'));
    
    if (videoFiles?.length > 0) {
      navigate('/video-upload-analysis', { state: { droppedFiles: videoFiles } });
    }
  };

  return (
    <div className="space-y-6">
      {/* Desktop Upload Zone */}
      <div className="hidden lg:block">
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
            isDragOver
              ? 'border-primary bg-primary/5 scale-105' :'border-border hover:border-primary/50 hover:bg-muted/30'
          }`}
        >
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Upload" size={32} className="text-primary" />
          </div>
          
          <h3 className="text-lg font-semibold text-foreground mb-2">
            {isDragOver ? 'Drop your video here' : 'Quick Video Upload'}
          </h3>
          
          <p className="text-muted-foreground mb-4">
            Drag and drop your training video or click to browse
          </p>
          
          <Button
            variant="default"
            iconName="Upload"
            iconPosition="left"
            onClick={() => navigate('/video-upload-analysis')}
          >
            Choose Video File
          </Button>
        </div>
      </div>
      {/* Quick Actions Grid */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActionItems?.map((item) => (
            <button
              key={item?.id}
              onClick={item?.action}
              className="flex flex-col items-center p-4 rounded-lg border border-border hover:bg-muted/50 hover:border-primary/30 transition-smooth focus-ring group"
            >
              <div className={`w-12 h-12 ${item?.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <Icon name={item?.icon} size={24} color="white" />
              </div>
              
              <h3 className="font-medium text-foreground mb-1">{item?.title}</h3>
              <p className="text-sm text-muted-foreground text-center">{item?.description}</p>
            </button>
          ))}
        </div>
      </div>
      {/* Mobile FAB */}
      <button
        onClick={() => navigate('/video-upload-analysis')}
        className="lg:hidden fixed bottom-20 right-4 z-50 w-14 h-14 bg-primary text-white rounded-full shadow-lg hover:shadow-xl transition-all focus-ring flex items-center justify-center"
      >
        <Icon name="Plus" size={24} color="white" />
      </button>
    </div>
  );
};

export default QuickActions;