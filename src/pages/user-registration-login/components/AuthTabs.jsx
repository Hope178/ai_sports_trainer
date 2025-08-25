import React from 'react';
import Icon from '../../../components/AppIcon';

const AuthTabs = ({ activeTab, onTabChange, isLoading }) => {
  const tabs = [
    {
      id: 'login',
      label: 'Sign In',
      icon: 'LogIn',
      description: 'Welcome back'
    },
    {
      id: 'register',
      label: 'Sign Up',
      icon: 'UserPlus',
      description: 'Create account'
    }
  ];

  return (
    <div className="mb-8">
      <div className="flex bg-muted rounded-lg p-1">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => onTabChange(tab?.id)}
            disabled={isLoading}
            className={`
              flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-md transition-smooth focus-ring
              ${activeTab === tab?.id
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
              }
            `}
          >
            <Icon 
              name={tab?.icon} 
              size={18} 
              className={activeTab === tab?.id ? 'text-primary' : ''} 
            />
            <span className="font-medium">{tab?.label}</span>
          </button>
        ))}
      </div>
      <div className="text-center mt-4">
        <p className="text-sm text-muted-foreground">
          {activeTab === 'login' ?'Welcome back to AI Sports Trainer' :'Join thousands of athletes improving their skills'
          }
        </p>
      </div>
    </div>
  );
};

export default AuthTabs;