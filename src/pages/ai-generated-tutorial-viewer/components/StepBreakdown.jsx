import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StepBreakdown = ({ 
  steps = [], 
  currentStep = 0, 
  onStepClick, 
  completedSteps = [] 
}) => {
  const [expandedSteps, setExpandedSteps] = useState(new Set([0]));

  const toggleStep = (stepIndex) => {
    const newExpanded = new Set(expandedSteps);
    if (newExpanded?.has(stepIndex)) {
      newExpanded?.delete(stepIndex);
    } else {
      newExpanded?.add(stepIndex);
    }
    setExpandedSteps(newExpanded);
  };

  const handleStepClick = (step, index) => {
    onStepClick?.(step?.timestamp, index);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds?.toString()?.padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Step-by-Step Breakdown</h3>
        <div className="text-sm text-muted-foreground">
          {completedSteps?.length} of {steps?.length} completed
        </div>
      </div>
      <div className="space-y-3">
        {steps?.map((step, index) => {
          const isExpanded = expandedSteps?.has(index);
          const isCompleted = completedSteps?.includes(index);
          const isCurrent = currentStep === index;

          return (
            <div
              key={index}
              className={`border rounded-lg transition-all duration-200 ${
                isCurrent 
                  ? 'border-primary bg-primary/5' 
                  : isCompleted 
                    ? 'border-success/30 bg-success/5' :'border-border bg-card'
              }`}
            >
              <div
                className="flex items-center justify-between p-4 cursor-pointer"
                onClick={() => toggleStep(index)}
              >
                <div className="flex items-center space-x-3">
                  {/* Step Status Icon */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isCompleted 
                      ? 'bg-success text-success-foreground' 
                      : isCurrent 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted text-muted-foreground'
                  }`}>
                    {isCompleted ? (
                      <Icon name="Check" size={16} />
                    ) : (
                      <span className="text-sm font-medium">{index + 1}</span>
                    )}
                  </div>

                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{step?.title}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xs text-muted-foreground">
                        {formatTime(step?.timestamp)}
                      </span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">
                        {step?.duration}s
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e?.stopPropagation();
                      handleStepClick(step, index);
                    }}
                    className="text-primary hover:text-primary"
                  >
                    <Icon name="Play" size={14} />
                    Watch
                  </Button>
                  
                  <Icon
                    name={isExpanded ? "ChevronUp" : "ChevronDown"}
                    size={16}
                    className="text-muted-foreground"
                  />
                </div>
              </div>
              {/* Expanded Content */}
              {isExpanded && (
                <div className="px-4 pb-4 border-t border-border/50">
                  <div className="pt-4 space-y-4">
                    {/* Description */}
                    <div>
                      <h5 className="text-sm font-medium text-foreground mb-2">Description</h5>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step?.description}
                      </p>
                    </div>

                    {/* Key Points */}
                    {step?.keyPoints && step?.keyPoints?.length > 0 && (
                      <div>
                        <h5 className="text-sm font-medium text-foreground mb-2">Key Points</h5>
                        <ul className="space-y-1">
                          {step?.keyPoints?.map((point, pointIndex) => (
                            <li key={pointIndex} className="flex items-start space-x-2">
                              <Icon name="CheckCircle2" size={14} className="text-success mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Common Mistakes */}
                    {step?.commonMistakes && step?.commonMistakes?.length > 0 && (
                      <div>
                        <h5 className="text-sm font-medium text-foreground mb-2">Common Mistakes</h5>
                        <ul className="space-y-1">
                          {step?.commonMistakes?.map((mistake, mistakeIndex) => (
                            <li key={mistakeIndex} className="flex items-start space-x-2">
                              <Icon name="AlertTriangle" size={14} className="text-warning mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{mistake}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleStepClick(step, index)}
                        iconName="Play"
                        iconPosition="left"
                      >
                        Go to Step
                      </Button>
                      
                      {!isCompleted && (
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="Check"
                          iconPosition="left"
                          className="text-success hover:text-success"
                        >
                          Mark Complete
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepBreakdown;