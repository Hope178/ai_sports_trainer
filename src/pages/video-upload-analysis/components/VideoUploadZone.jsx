import React, { useState, useRef, useCallback } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VideoUploadZone = ({ onFileSelect, isUploading, uploadProgress }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const handleDragOver = useCallback((e) => {
    e?.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e?.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e?.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e?.dataTransfer?.files);
    const videoFile = files?.find(file => file?.type?.startsWith('video/'));
    
    if (videoFile) {
      onFileSelect(videoFile);
    }
  }, [onFileSelect]);

  const handleFileSelect = useCallback((e) => {
    const file = e?.target?.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleBrowseClick = () => {
    fileInputRef?.current?.click();
  };

  const handleCameraClick = () => {
    cameraInputRef?.current?.click();
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <div className="w-full">
      <div
        className={`
          relative border-2 border-dashed rounded-xl p-8 lg:p-12 text-center transition-all duration-300
          ${isDragOver 
            ? 'border-primary bg-primary/5 scale-[1.02]' 
            : 'border-border bg-muted/30 hover:border-primary/50 hover:bg-muted/50'
          }
          ${isUploading ? 'pointer-events-none opacity-75' : 'cursor-pointer'}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={!isUploading ? handleBrowseClick : undefined}
      >
        {/* Upload Progress Overlay */}
        {isUploading && (
          <div className="absolute inset-0 bg-card/90 rounded-xl flex items-center justify-center z-10">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 relative">
                <div className="w-16 h-16 border-4 border-muted rounded-full"></div>
                <div 
                  className="absolute top-0 left-0 w-16 h-16 border-4 border-primary rounded-full border-t-transparent animate-spin"
                ></div>
              </div>
              <p className="text-sm font-medium text-foreground mb-2">Uploading video...</p>
              <p className="text-xs text-muted-foreground">{uploadProgress}% complete</p>
            </div>
          </div>
        )}

        {/* Upload Icon */}
        <div className={`
          w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center transition-all duration-300
          ${isDragOver ? 'bg-primary text-primary-foreground scale-110' : 'bg-primary/10 text-primary'}
        `}>
          <Icon 
            name={isDragOver ? "Upload" : "Video"} 
            size={32} 
            className={isDragOver ? "animate-bounce" : ""}
          />
        </div>

        {/* Upload Text */}
        <div className="space-y-2 mb-8">
          <h3 className="text-lg font-semibold text-foreground">
            {isDragOver ? "Drop your video here" : "Upload Training Video"}
          </h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Drag and drop your training video here, or click to browse files. 
            Our AI will analyze your technique and generate personalized tutorials.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Button
            variant="default"
            iconName="FolderOpen"
            iconPosition="left"
            onClick={handleBrowseClick}
            disabled={isUploading}
            className="w-full sm:w-auto"
          >
            Browse Files
          </Button>
          
          <Button
            variant="outline"
            iconName="Camera"
            iconPosition="left"
            onClick={handleCameraClick}
            disabled={isUploading}
            className="w-full sm:w-auto"
          >
            Use Camera
          </Button>
        </div>

        {/* File Requirements */}
        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="FileVideo" size={14} />
              <span>MP4, MOV, AVI</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="HardDrive" size={14} />
              <span>Max 500MB</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={14} />
              <span>Up to 10 minutes</span>
            </div>
          </div>
        </div>

        {/* Hidden File Inputs */}
        <input
          ref={fileInputRef}
          type="file"
          accept="video/mp4,video/mov,video/avi"
          onChange={handleFileSelect}
          className="hidden"
        />
        
        <input
          ref={cameraInputRef}
          type="file"
          accept="video/*"
          capture="environment"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
    </div>
  );
};

export default VideoUploadZone;