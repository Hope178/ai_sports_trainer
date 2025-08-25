import React from 'react';
import Icon from '../AppIcon';

const UploadProgressIndicator = ({ 
  isVisible = false, 
  progress = 0, 
  status = 'uploading', 
  fileName = '', 
  onCancel = () => {},
  onMinimize = () => {},
  isMinimized = false 
}) => {
  if (!isVisible) {
    return null;
  }

  const getStatusIcon = () => {
    switch (status) {
      case 'uploading':
        return 'Upload';
      case 'processing':
        return 'Cpu';
      case 'analyzing':
        return 'Brain';
      case 'completed':
        return 'CheckCircle';
      case 'error':
        return 'AlertCircle';
      default:
        return 'Upload';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'uploading':
        return 'Uploading video...';
      case 'processing':
        return 'Processing video...';
      case 'analyzing':
        return 'AI analyzing movement...';
      case 'completed':
        return 'Analysis complete!';
      case 'error':
        return 'Upload failed';
      default:
        return 'Processing...';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'completed':
        return 'text-success';
      case 'error':
        return 'text-error';
      default:
        return 'text-primary';
    }
  };

  const getProgressColor = () => {
    switch (status) {
      case 'completed':
        return 'bg-success';
      case 'error':
        return 'bg-error';
      default:
        return 'bg-primary';
    }
  };

  if (isMinimized) {
    return (
      <div className="fixed bottom-20 md:bottom-4 right-4 z-60">
        <button
          onClick={onMinimize}
          className="flex items-center space-x-2 bg-card border border-border rounded-lg px-3 py-2 shadow-elevated hover:shadow-lg transition-smooth focus-ring"
        >
          <Icon name={getStatusIcon()} size={16} className={getStatusColor()} />
          <div className="w-16 h-1 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${getProgressColor()}`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs text-muted-foreground">{progress}%</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-20 md:bottom-4 right-4 z-60 w-80 max-w-[calc(100vw-2rem)]">
      <div className="bg-card border border-border rounded-lg shadow-elevated p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Icon name={getStatusIcon()} size={18} className={getStatusColor()} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-foreground truncate">
                {getStatusText()}
              </p>
              {fileName && (
                <p className="text-xs text-muted-foreground truncate mt-0.5">
                  {fileName}
                </p>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-1 ml-2">
            <button
              onClick={onMinimize}
              className="p-1 text-muted-foreground hover:text-foreground transition-smooth focus-ring rounded"
              title="Minimize"
            >
              <Icon name="Minus" size={14} />
            </button>
            
            {status !== 'completed' && (
              <button
                onClick={onCancel}
                className="p-1 text-muted-foreground hover:text-error transition-smooth focus-ring rounded"
                title="Cancel"
              >
                <Icon name="X" size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${getProgressColor()}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Estimated Time */}
        {status !== 'completed' && status !== 'error' && (
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Estimated time remaining</span>
            <span>
              {status === 'uploading' ? '2-3 minutes' : 
               status === 'processing'? '1-2 minutes' : '30-60 seconds'}
            </span>
          </div>
        )}

        {/* Action Buttons */}
        {status === 'completed' && (
          <div className="flex space-x-2 mt-3">
            <button className="flex-1 bg-primary text-primary-foreground text-xs py-2 px-3 rounded-md hover:bg-primary/90 transition-smooth focus-ring">
              View Results
            </button>
            <button 
              onClick={onCancel}
              className="text-xs py-2 px-3 text-muted-foreground hover:text-foreground transition-smooth focus-ring rounded-md"
            >
              Dismiss
            </button>
          </div>
        )}

        {status === 'error' && (
          <div className="flex space-x-2 mt-3">
            <button className="flex-1 bg-primary text-primary-foreground text-xs py-2 px-3 rounded-md hover:bg-primary/90 transition-smooth focus-ring">
              Try Again
            </button>
            <button 
              onClick={onCancel}
              className="text-xs py-2 px-3 text-muted-foreground hover:text-foreground transition-smooth focus-ring rounded-md"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadProgressIndicator;