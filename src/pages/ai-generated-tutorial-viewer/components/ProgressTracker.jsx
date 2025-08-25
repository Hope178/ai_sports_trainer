import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProgressTracker = ({ 
  totalSteps = 0, 
  completedSteps = [], 
  currentStep = 0,
  onStepComplete,
  onResetProgress 
}) => {
  const progressPercentage = totalSteps > 0 ? (completedSteps?.length / totalSteps) * 100 : 0;
  const isCurrentStepCompleted = completedSteps?.includes(currentStep);

  const handleStepComplete = () => {
    if (!isCurrentStepCompleted) {
      onStepComplete?.(currentStep);
    }
  };

  const getProgressColor = () => {
    if (progressPercentage === 100) return 'bg-success';
    if (progressPercentage >= 75) return 'bg-primary';
    if (progressPercentage >= 50) return 'bg-warning';
    return 'bg-muted-foreground';
  };

  const getProgressText = () => {
    if (progressPercentage === 100) return 'Tutorial Completed!';
    if (progressPercentage >= 75) return 'Almost Done!';
    if (progressPercentage >= 50) return 'Halfway There!';
    if (progressPercentage > 0) return 'Good Progress!';
    return 'Get Started!';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Your Progress</h3>
        {completedSteps?.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onResetProgress}
            className="text-muted-foreground hover:text-foreground"
          >
            <Icon name="RotateCcw" size={14} />
            Reset
          </Button>
        )}
      </div>
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{getProgressText()}</span>
          <span className="font-medium text-foreground">
            {completedSteps?.length}/{totalSteps}
          </span>
        </div>
        
        <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${getProgressColor()}`}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        
        <div className="text-xs text-muted-foreground text-center">
          {Math.round(progressPercentage)}% Complete
        </div>
      </div>
      {/* Current Step Status */}
      <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
        <div className="flex items-center space-x-3">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            isCurrentStepCompleted 
              ? 'bg-success text-success-foreground' 
              : 'bg-primary text-primary-foreground'
          }`}>
            {isCurrentStepCompleted ? (
              <Icon name="Check" size={16} />
            ) : (
              <span className="text-sm font-medium">{currentStep + 1}</span>
            )}
          </div>
          
          <div>
            <p className="text-sm font-medium text-foreground">
              Step {currentStep + 1}
            </p>
            <p className="text-xs text-muted-foreground">
              {isCurrentStepCompleted ? 'Completed' : 'In Progress'}
            </p>
          </div>
        </div>

        {!isCurrentStepCompleted && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleStepComplete}
            iconName="Check"
            iconPosition="left"
          >
            Mark Complete
          </Button>
        )}
      </div>
      {/* Achievement Badges */}
      {progressPercentage > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-medium text-foreground">Achievements</h4>
          <div className="flex flex-wrap gap-2">
            {progressPercentage >= 25 && (
              <div className="flex items-center space-x-1 bg-accent/10 text-accent px-2 py-1 rounded-full">
                <Icon name="Award" size={12} />
                <span className="text-xs">First Steps</span>
              </div>
            )}
            
            {progressPercentage >= 50 && (
              <div className="flex items-center space-x-1 bg-primary/10 text-primary px-2 py-1 rounded-full">
                <Icon name="Target" size={12} />
                <span className="text-xs">Halfway Hero</span>
              </div>
            )}
            
            {progressPercentage >= 75 && (
              <div className="flex items-center space-x-1 bg-warning/10 text-warning px-2 py-1 rounded-full">
                <Icon name="Zap" size={12} />
                <span className="text-xs">Almost There</span>
              </div>
            )}
            
            {progressPercentage === 100 && (
              <div className="flex items-center space-x-1 bg-success/10 text-success px-2 py-1 rounded-full">
                <Icon name="Trophy" size={12} />
                <span className="text-xs">Master</span>
              </div>
            )}
          </div>
        </div>
      )}
      {/* Next Steps */}
      {progressPercentage < 100 && (
        <div className="pt-2 border-t border-border/50">
          <p className="text-xs text-muted-foreground mb-2">Next up:</p>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-muted flex items-center justify-center">
              <span className="text-xs font-medium text-muted-foreground">
                {currentStep + 2}
              </span>
            </div>
            <span className="text-xs text-muted-foreground">
              Continue to next step when ready
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressTracker;