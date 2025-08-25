import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import PrimaryNavigation from '../../components/ui/PrimaryNavigation';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Icon from '../../components/AppIcon';

// Import components
import ProfileHeader from './components/ProfileHeader';
import ProfileInfoTab from './components/ProfileInfoTab';
import ProgressAnalyticsTab from './components/ProgressAnalyticsTab';
import AchievementBadges from './components/AchievementBadges';
import TrainingHistoryTab from './components/TrainingHistoryTab';
import SettingsTab from './components/SettingsTab';

const UserProfileProgressTracking = () => {
  const [activeTab, setActiveTab] = useState('profile');

  // Mock user data
  const userData = {
    id: 1,
    name: 'John Athlete',
    firstName: 'John',
    lastName: 'Athlete',
    email: 'john.athlete@example.com',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '1995-03-15',
    location: 'Los Angeles, CA',
    bio: `Passionate basketball player with 8 years of experience. Always looking to improve my technique and help others reach their athletic goals. Love analyzing game footage and perfecting fundamentals.`,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    joinDate: 'March 2024',
    primarySport: 'basketball',
    skillLevel: 'intermediate',
    trainingGoals: ['technique', 'strength', 'speed'],
    availableEquipment: ['dumbbells', 'resistance_bands', 'yoga_mat', 'basketball'],
    isPublic: true,
    showAchievements: true,
    allowTutorialSharing: true
  };

  // Mock stats data
  const statsData = [
    { label: 'Training Sessions', value: '47' },
    { label: 'Hours Trained', value: '23.5' },
    { label: 'Tutorials Created', value: '18' },
    { label: 'Current Streak', value: '12' }
  ];

  const breadcrumbItems = [
    { label: 'Dashboard', path: '/dashboard-training-overview' },
    { label: 'Profile & Progress' }
  ];

  const tabs = [
    { id: 'profile', label: 'Profile Info', icon: 'User' },
    { id: 'analytics', label: 'Progress Analytics', icon: 'BarChart3' },
    { id: 'achievements', label: 'Achievements', icon: 'Award' },
    { id: 'history', label: 'Training History', icon: 'Activity' },
    { id: 'settings', label: 'Settings', icon: 'Settings' }
  ];

  const handleSaveProfile = (formData) => {
    console.log('Saving profile data:', formData);
    // Mock save functionality
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileInfoTab user={userData} onSave={handleSaveProfile} />;
      case 'analytics':
        return <ProgressAnalyticsTab />;
      case 'achievements':
        return <AchievementBadges />;
      case 'history':
        return <TrainingHistoryTab />;
      case 'settings':
        return <SettingsTab />;
      default:
        return <ProfileInfoTab user={userData} onSave={handleSaveProfile} />;
    }
  };

  return (
    <>
      <Helmet>
        <title>Profile & Progress - AI Sports Trainer</title>
        <meta name="description" content="Manage your profile, track training progress, view achievements, and customize your AI Sports Trainer experience." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <PrimaryNavigation />
        
        <main className="pt-32 md:pt-24 pb-20 md:pb-8">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <Breadcrumb items={breadcrumbItems} />
            
            {/* Profile Header */}
            <ProfileHeader user={userData} stats={statsData} />

            {/* Tab Navigation */}
            <div className="bg-card border border-border rounded-lg mb-6">
              <div className="flex overflow-x-auto scrollbar-hide">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`
                      flex items-center space-x-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-smooth focus-ring
                      ${activeTab === tab?.id
                        ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }
                    `}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span>{tab?.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="min-h-[600px]">
              {renderTabContent()}
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default UserProfileProgressTracking;