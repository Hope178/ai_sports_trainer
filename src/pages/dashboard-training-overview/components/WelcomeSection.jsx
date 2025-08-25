import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeSection = ({ userName = "John Athlete" }) => {
  const currentHour = new Date()?.getHours();
  const getGreeting = () => {
    if (currentHour < 12) return "Good morning";
    if (currentHour < 17) return "Good afternoon";
    return "Good evening";
  };

  const currentDate = new Date()?.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="bg-gradient-to-r from-primary to-primary/80 rounded-xl p-6 text-white mb-6">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-1">
            {getGreeting()}, {userName}!
          </h1>
          <p className="text-white/80 text-sm mb-4">{currentDate}</p>
          <p className="text-white/90">
            Ready to elevate your training today? Let's analyze your performance and unlock new skills.
          </p>
        </div>
        <div className="hidden md:block">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <Icon name="Zap" size={32} color="white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;