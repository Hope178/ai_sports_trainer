import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AnalysisProgress = ({ 
  isVisible, 
  stage, 
  progress, 
  fileName, 
  onCancel, 
  onViewResults,
  estimatedTime 
}) => {
  const stages = [
    {
      key: 'uploading',
      label: 'Uploading Video',
      icon: 'Upload',
      description: 'Transferring your video to our servers...'
    },
    {
      key: 'processing',
      label: 'Processing Video',
      icon: 'Cpu',
      description: 'Preparing video for AI analysis...'
    },
    {
      key: 'analyzing',
      label: 'AI Analysis',
      icon: 'Brain',
      description: 'Analyzing movement patterns and technique...'
    },
    {
      key: 'generating',
      label: 'Generating Tutorial',
      icon: 'FileText',
      description: 'Creating personalized step-by-step tutorial...'
    },
    {
      key: 'completed',
      label: 'Analysis Complete',
      icon: 'CheckCircle',
      description: 'Your personalized tutorial is ready!'
    },
    {
      key: 'error',
      label: 'Analysis Failed',
      icon: 'AlertCircle',
      description: 'Something went wrong during analysis.'
    }
  ];

  const currentStage = stages?.find(s => s?.key === stage) || stages?.[0];
  const currentStageIndex = stages?.findIndex(s => s?.key === stage);

  const getStageStatus = (index) => {
    if (stage === 'error') {
      return index <= currentStageIndex ? 'error' : 'pending';
    }
    if (index < currentStageIndex) return 'completed';
    if (index === currentStageIndex) return 'active';
    return 'pending';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-success bg-success/10 border-success/20';
      case 'active':
        return 'text-primary bg-primary/10 border-primary/20';
      case 'error':
        return 'text-error bg-error/10 border-error/20';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className={`
            w-10 h-10 rounded-full flex items-center justify-center
            ${stage === 'error' ? 'bg-error/10 text-error' : 'bg-primary/10 text-primary'}
          `}>
            <Icon 
              name={currentStage?.icon} 
              size={20} 
              className={stage === 'active' ? 'animate-pulse' : ''}
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {currentStage?.label}
            </h3>
            <p className="text-sm text-muted-foreground">
              {fileName}
            </p>
          </div>
        </div>
        
        {stage !== 'completed' && stage !== 'error' && (
          <Button
            variant="ghost"
            iconName="X"
            onClick={onCancel}
            className="text-muted-foreground hover:text-error"
          />
        )}
      </div>
      {/* Progress Steps */}
      <div className="space-y-4 mb-6">
        {stages?.slice(0, -1)?.map((stageItem, index) => {
          const status = getStageStatus(index);
          
          return (
            <div key={stageItem?.key} className="flex items-center space-x-3">
              <div className={`
                w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300
                ${getStatusColor(status)}
              `}>
                {status === 'completed' ? (
                  <Icon name="Check" size={14} />
                ) : status === 'active' ? (
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                ) : status === 'error' ? (
                  <Icon name="X" size={14} />
                ) : (
                  <span className="text-xs font-medium">{index + 1}</span>
                )}
              </div>
              <div className="flex-1">
                <p className={`
                  text-sm font-medium transition-colors
                  ${status === 'active' ? 'text-foreground' : 
                    status === 'completed' ? 'text-success' :
                    status === 'error' ? 'text-error' : 'text-muted-foreground'}
                `}>
                  {stageItem?.label}
                </p>
                {status === 'active' && (
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {stageItem?.description}
                  </p>
                )}
              </div>
              {status === 'active' && (
                <div className="text-xs text-muted-foreground">
                  {progress}%
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* Progress Bar */}
      {stage !== 'completed' && stage !== 'error' && (
        <div className="space-y-2 mb-6">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Overall Progress</span>
            <span className="text-foreground font-medium">{progress}%</span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
      {/* Status Message */}
      <div className={`
        p-4 rounded-lg border
        ${stage === 'error' ? 'bg-error/5 border-error/20' : 'bg-muted/30 border-border'}
      `}>
        <p className="text-sm text-foreground mb-2">
          {currentStage?.description}
        </p>
        
        {stage !== 'completed' && stage !== 'error' && estimatedTime && (
          <p className="text-xs text-muted-foreground">
            Estimated time remaining: {estimatedTime}
          </p>
        )}
      </div>
      {/* Action Buttons */}
      {stage === 'completed' && (
        <div className="flex space-x-3 mt-6">
          <Button
            variant="default"
            iconName="Eye"
            iconPosition="left"
            onClick={onViewResults}
            fullWidth
          >
            View Tutorial
          </Button>
        </div>
      )}
      {stage === 'error' && (
        <div className="flex space-x-3 mt-6">
          <Button
            variant="default"
            iconName="RotateCcw"
            iconPosition="left"
            onClick={onCancel}
            fullWidth
          >
            Try Again
          </Button>
          <Button
            variant="outline"
            onClick={onCancel}
          >
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
};

export default AnalysisProgress;