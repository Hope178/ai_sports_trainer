import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import PrimaryNavigation from '../../components/ui/PrimaryNavigation';
import Breadcrumb from '../../components/ui/Breadcrumb';
import UploadProgressIndicator from '../../components/ui/UploadProgressIndicator';
import VideoUploadZone from './components/VideoUploadZone';
import VideoMetadataForm from './components/VideoMetadataForm';
import VideoPreview from './components/VideoPreview';
import AnalysisProgress from './components/AnalysisProgress';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const VideoUploadAnalysis = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [analysisStage, setAnalysisStage] = useState('uploading');
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [showAnalysisProgress, setShowAnalysisProgress] = useState(false);
  const [progressMinimized, setProgressMinimized] = useState(false);

  const breadcrumbItems = [
    { label: 'Dashboard', path: '/dashboard-training-overview' },
    { label: 'Video Upload & Analysis' }
  ];

  // Simulate upload progress
  useEffect(() => {
    if (isUploading && uploadProgress < 100) {
      const timer = setTimeout(() => {
        setUploadProgress(prev => Math.min(prev + Math.random() * 15, 100));
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isUploading, uploadProgress]);

  // Simulate analysis progress
  useEffect(() => {
    if (isProcessing && analysisProgress < 100) {
      const timer = setTimeout(() => {
        setAnalysisProgress(prev => {
          const newProgress = Math.min(prev + Math.random() * 10, 100);
          
          // Update stages based on progress
          if (newProgress < 25) {
            setAnalysisStage('uploading');
          } else if (newProgress < 50) {
            setAnalysisStage('processing');
          } else if (newProgress < 85) {
            setAnalysisStage('analyzing');
          } else if (newProgress < 100) {
            setAnalysisStage('generating');
          } else {
            setAnalysisStage('completed');
            setIsProcessing(false);
          }
          
          return newProgress;
        });
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isProcessing, analysisProgress]);

  const handleFileSelect = (file) => {
    // Validate file
    const maxSize = 500 * 1024 * 1024; // 500MB
    const allowedTypes = ['video/mp4', 'video/mov', 'video/avi'];
    
    if (file?.size > maxSize) {
      alert('File size must be less than 500MB');
      return;
    }
    
    if (!allowedTypes?.includes(file?.type)) {
      alert('Please select a valid video file (MP4, MOV, or AVI)');
      return;
    }
    
    setSelectedFile(file);
    setUploadProgress(0);
    setIsUploading(true);
    
    // Simulate upload completion
    setTimeout(() => {
      setIsUploading(false);
      setUploadProgress(100);
    }, 3000);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setUploadProgress(0);
    setIsUploading(false);
    setIsProcessing(false);
    setShowAnalysisProgress(false);
    setAnalysisProgress(0);
    setAnalysisStage('uploading');
  };

  const handleFormSubmit = (formData) => {
    if (!selectedFile) return;
    
    setIsProcessing(true);
    setShowAnalysisProgress(true);
    setAnalysisProgress(0);
    setAnalysisStage('uploading');
    setProgressMinimized(false);
  };

  const handleCancelAnalysis = () => {
    setIsProcessing(false);
    setShowAnalysisProgress(false);
    setAnalysisProgress(0);
    setAnalysisStage('uploading');
  };

  const handleViewResults = () => {
    navigate('/ai-generated-tutorial-viewer');
  };

  const getEstimatedTime = () => {
    switch (analysisStage) {
      case 'uploading':
        return '2-3 minutes';
      case 'processing':
        return '1-2 minutes';
      case 'analyzing':
        return '2-4 minutes';
      case 'generating':
        return '30-60 seconds';
      default:
        return '';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PrimaryNavigation />
      <main className="pt-32 md:pt-28 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <Breadcrumb items={breadcrumbItems} />
          
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Icon name="Upload" size={24} className="text-primary" />
              </div>
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
                  Video Upload & Analysis
                </h1>
                <p className="text-muted-foreground mt-1">
                  Upload your training video and get AI-powered technique analysis
                </p>
              </div>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-muted/30 rounded-xl">
              <div className="text-center">
                <div className="text-lg font-semibold text-foreground">500MB</div>
                <div className="text-xs text-muted-foreground">Max file size</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-foreground">10 min</div>
                <div className="text-xs text-muted-foreground">Max duration</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-foreground">2-5 min</div>
                <div className="text-xs text-muted-foreground">Analysis time</div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Upload & Preview */}
            <div className="space-y-6">
              {!selectedFile ? (
                <VideoUploadZone
                  onFileSelect={handleFileSelect}
                  isUploading={isUploading}
                  uploadProgress={uploadProgress}
                />
              ) : (
                <VideoPreview
                  file={selectedFile}
                  onRemove={handleRemoveFile}
                />
              )}
              
              {/* Upload Tips */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                  <Icon name="Lightbulb" size={20} className="text-accent mr-2" />
                  Tips for Better Analysis
                </h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                    <span>Record in good lighting with clear visibility of your movements</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                    <span>Keep the camera steady and at a good angle to capture your form</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                    <span>Include the full movement from start to finish</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                    <span>Avoid background noise and distractions</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column - Form & Progress */}
            <div className="space-y-6">
              {!showAnalysisProgress ? (
                <VideoMetadataForm
                  onSubmit={handleFormSubmit}
                  isProcessing={isProcessing}
                  selectedFile={selectedFile}
                />
              ) : (
                <AnalysisProgress
                  isVisible={showAnalysisProgress}
                  stage={analysisStage}
                  progress={analysisProgress}
                  fileName={selectedFile?.name}
                  onCancel={handleCancelAnalysis}
                  onViewResults={handleViewResults}
                  estimatedTime={getEstimatedTime()}
                />
              )}
              
              {/* Recent Uploads */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                  <Icon name="History" size={20} className="text-primary mr-2" />
                  Recent Uploads
                </h3>
                
                <div className="space-y-3">
                  {[
                    {
                      name: "Basketball_Free_Throw.mp4",
                      sport: "Basketball",
                      date: "2 hours ago",
                      status: "completed"
                    },
                    {
                      name: "Tennis_Serve_Practice.mov",
                      sport: "Tennis",
                      date: "1 day ago",
                      status: "completed"
                    },
                    {
                      name: "Soccer_Penalty_Kick.mp4",
                      sport: "Soccer",
                      date: "3 days ago",
                      status: "completed"
                    }
                  ]?.map((upload, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
                          <Icon name="CheckCircle" size={16} className="text-success" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground truncate">
                            {upload?.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {upload?.sport} • {upload?.date}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        iconName="Eye"
                        onClick={() => navigate('/ai-generated-tutorial-viewer')}
                        className="text-muted-foreground hover:text-primary"
                      />
                    </div>
                  ))}
                </div>
                
                <Button
                  variant="outline"
                  iconName="MoreHorizontal"
                  iconPosition="left"
                  onClick={() => navigate('/user-profile-progress-tracking')}
                  fullWidth
                  className="mt-4"
                >
                  View All Uploads
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Upload Progress Indicator */}
      <UploadProgressIndicator
        isVisible={isProcessing}
        progress={analysisProgress}
        status={analysisStage}
        fileName={selectedFile?.name}
        onCancel={handleCancelAnalysis}
        onMinimize={() => setProgressMinimized(!progressMinimized)}
        isMinimized={progressMinimized}
      />
    </div>
  );
};

export default VideoUploadAnalysis;