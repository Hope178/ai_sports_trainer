import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressCards = () => {
  const progressData = [
    {
      id: 1,
      title: "Videos Analyzed",
      value: "24",
      change: "+3 this week",
      changeType: "positive",
      icon: "Video",
      color: "bg-blue-500"
    },
    {
      id: 2,
      title: "Tutorials Completed",
      value: "18",
      change: "+5 this week",
      changeType: "positive",
      icon: "BookOpen",
      color: "bg-green-500"
    },
    {
      id: 3,
      title: "Skill Improvements",
      value: "7",
      change: "+2 this week",
      changeType: "positive",
      icon: "TrendingUp",
      color: "bg-purple-500"
    },
    {
      id: 4,
      title: "Training Hours",
      value: "42.5",
      change: "+8.5 this week",
      changeType: "positive",
      icon: "Clock",
      color: "bg-orange-500"
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {progressData?.map((item) => (
        <div key={item?.id} className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-smooth">
          <div className="flex items-center justify-between mb-3">
            <div className={`w-10 h-10 ${item?.color} rounded-lg flex items-center justify-center`}>
              <Icon name={item?.icon} size={20} color="white" />
            </div>
            <Icon name="TrendingUp" size={16} className="text-success" />
          </div>
          
          <div className="space-y-1">
            <p className="text-2xl font-bold text-foreground">{item?.value}</p>
            <p className="text-xs text-muted-foreground">{item?.title}</p>
            <p className={`text-xs ${item?.changeType === 'positive' ? 'text-success' : 'text-error'}`}>
              {item?.change}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProgressCards;