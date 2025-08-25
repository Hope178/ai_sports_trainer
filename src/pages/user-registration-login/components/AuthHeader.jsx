import React from 'react';
import Icon from '../../../components/AppIcon';

const AuthHeader = () => {
  return (
    <div className="text-center mb-8">
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
          <Icon name="Zap" size={32} color="white" strokeWidth={2.5} />
        </div>
      </div>
      
      <h1 className="text-3xl font-bold text-foreground mb-2">
        AI Sports Trainer
      </h1>
      
      <p className="text-muted-foreground text-lg max-w-md mx-auto">
        Elevate your athletic performance with AI-powered training analysis and personalized tutorials
      </p>
      
      <div className="flex items-center justify-center space-x-6 mt-6 text-sm text-muted-foreground">
        <div className="flex items-center space-x-2">
          <Icon name="Video" size={16} className="text-primary" />
          <span>Video Analysis</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Brain" size={16} className="text-primary" />
          <span>AI Coaching</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="TrendingUp" size={16} className="text-primary" />
          <span>Progress Tracking</span>
        </div>
      </div>
    </div>
  );
};

export default AuthHeader;