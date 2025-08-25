import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const SettingsTab = () => {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    weeklyReport: true,
    achievementAlerts: true,
    tutorialReminders: false,
    socialUpdates: true
  });

  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    showProgress: true,
    showAchievements: true,
    allowTutorialSharing: true,
    dataCollection: true
  });

  const [preferences, setPreferences] = useState({
    language: 'en',
    timezone: 'America/New_York',
    units: 'imperial',
    autoPlay: true,
    qualityPreference: 'auto'
  });

  const [subscription, setSubscription] = useState({
    plan: 'premium',
    billingCycle: 'monthly',
    nextBilling: '2025-09-25',
    amount: '$19.99'
  });

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', label: 'German' },
    { value: 'it', label: 'Italian' }
  ];

  const timezoneOptions = [
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'UTC', label: 'UTC' }
  ];

  const unitsOptions = [
    { value: 'imperial', label: 'Imperial (ft, lbs)' },
    { value: 'metric', label: 'Metric (m, kg)' }
  ];

  const visibilityOptions = [
    { value: 'public', label: 'Public' },
    { value: 'friends', label: 'Friends Only' },
    { value: 'private', label: 'Private' }
  ];

  const qualityOptions = [
    { value: 'auto', label: 'Auto' },
    { value: '1080p', label: '1080p HD' },
    { value: '720p', label: '720p' },
    { value: '480p', label: '480p' }
  ];

  const handleNotificationChange = (key, value) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  const handlePrivacyChange = (key, value) => {
    setPrivacy(prev => ({ ...prev, [key]: value }));
  };

  const handlePreferenceChange = (key, value) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  const handleExportData = () => {
    // Mock data export
    console.log('Exporting user data...');
  };

  const handleDeleteAccount = () => {
    // Mock account deletion
    console.log('Account deletion requested...');
  };

  return (
    <div className="space-y-6">
      {/* Notifications */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Bell" size={20} className="mr-2" />
          Notification Preferences
        </h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Checkbox
              label="Email Notifications"
              description="Receive updates via email"
              checked={notifications?.email}
              onChange={(e) => handleNotificationChange('email', e?.target?.checked)}
            />
            
            <Checkbox
              label="Push Notifications"
              description="Browser and mobile push alerts"
              checked={notifications?.push}
              onChange={(e) => handleNotificationChange('push', e?.target?.checked)}
            />
            
            <Checkbox
              label="SMS Notifications"
              description="Text message alerts"
              checked={notifications?.sms}
              onChange={(e) => handleNotificationChange('sms', e?.target?.checked)}
            />
            
            <Checkbox
              label="Weekly Progress Report"
              description="Summary of your weekly training"
              checked={notifications?.weeklyReport}
              onChange={(e) => handleNotificationChange('weeklyReport', e?.target?.checked)}
            />
            
            <Checkbox
              label="Achievement Alerts"
              description="Notifications for new badges"
              checked={notifications?.achievementAlerts}
              onChange={(e) => handleNotificationChange('achievementAlerts', e?.target?.checked)}
            />
            
            <Checkbox
              label="Tutorial Reminders"
              description="Reminders to complete tutorials"
              checked={notifications?.tutorialReminders}
              onChange={(e) => handleNotificationChange('tutorialReminders', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
      {/* Privacy & Security */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Shield" size={20} className="mr-2" />
          Privacy & Security
        </h3>
        
        <div className="space-y-4">
          <Select
            label="Profile Visibility"
            description="Who can view your profile"
            options={visibilityOptions}
            value={privacy?.profileVisibility}
            onChange={(value) => handlePrivacyChange('profileVisibility', value)}
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Checkbox
              label="Show Progress Data"
              description="Display training progress publicly"
              checked={privacy?.showProgress}
              onChange={(e) => handlePrivacyChange('showProgress', e?.target?.checked)}
            />
            
            <Checkbox
              label="Show Achievements"
              description="Display badges on public profile"
              checked={privacy?.showAchievements}
              onChange={(e) => handlePrivacyChange('showAchievements', e?.target?.checked)}
            />
            
            <Checkbox
              label="Allow Tutorial Sharing"
              description="Let others share your tutorials"
              checked={privacy?.allowTutorialSharing}
              onChange={(e) => handlePrivacyChange('allowTutorialSharing', e?.target?.checked)}
            />
            
            <Checkbox
              label="Data Collection"
              description="Help improve our AI with your data"
              checked={privacy?.dataCollection}
              onChange={(e) => handlePrivacyChange('dataCollection', e?.target?.checked)}
            />
          </div>
          
          <div className="pt-4 border-t border-border">
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="outline" iconName="Key" iconPosition="left">
                Change Password
              </Button>
              
              <Button variant="outline" iconName="Smartphone" iconPosition="left">
                Two-Factor Auth
              </Button>
              
              <Button variant="outline" iconName="Download" iconPosition="left" onClick={handleExportData}>
                Export Data
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* App Preferences */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Settings" size={20} className="mr-2" />
          App Preferences
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Language"
            options={languageOptions}
            value={preferences?.language}
            onChange={(value) => handlePreferenceChange('language', value)}
          />
          
          <Select
            label="Timezone"
            options={timezoneOptions}
            value={preferences?.timezone}
            onChange={(value) => handlePreferenceChange('timezone', value)}
          />
          
          <Select
            label="Units"
            options={unitsOptions}
            value={preferences?.units}
            onChange={(value) => handlePreferenceChange('units', value)}
          />
          
          <Select
            label="Video Quality"
            options={qualityOptions}
            value={preferences?.qualityPreference}
            onChange={(value) => handlePreferenceChange('qualityPreference', value)}
          />
        </div>
        
        <div className="mt-4">
          <Checkbox
            label="Auto-play Videos"
            description="Automatically play videos when loaded"
            checked={preferences?.autoPlay}
            onChange={(e) => handlePreferenceChange('autoPlay', e?.target?.checked)}
          />
        </div>
      </div>
      {/* Subscription Management */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="CreditCard" size={20} className="mr-2" />
          Subscription
        </h3>
        
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-foreground capitalize">{subscription?.plan} Plan</h4>
              <p className="text-sm text-muted-foreground">
                Next billing: {new Date(subscription.nextBilling)?.toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </p>
            </div>
            <div className="text-right">
              <div className="text-xl font-bold text-primary">{subscription?.amount}</div>
              <div className="text-sm text-muted-foreground">per month</div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Button variant="outline" iconName="CreditCard" iconPosition="left">
            Update Payment
          </Button>
          
          <Button variant="outline" iconName="Receipt" iconPosition="left">
            Billing History
          </Button>
          
          <Button variant="outline" iconName="ArrowUpCircle" iconPosition="left">
            Upgrade Plan
          </Button>
        </div>
        
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground mb-2">
            Premium features include unlimited video uploads, advanced AI analysis, 
            priority support, and exclusive tutorials.
          </p>
          <Button variant="ghost" size="sm">
            Cancel Subscription
          </Button>
        </div>
      </div>
      {/* Account Management */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="UserX" size={20} className="mr-2" />
          Account Management
        </h3>
        
        <div className="space-y-4">
          <div className="bg-warning/5 border border-warning/20 rounded-lg p-4">
            <h4 className="font-semibold text-foreground mb-2">Danger Zone</h4>
            <p className="text-sm text-muted-foreground mb-4">
              These actions are permanent and cannot be undone. Please proceed with caution.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="outline" iconName="Trash2" iconPosition="left">
                Clear All Data
              </Button>
              
              <Button 
                variant="destructive" 
                iconName="UserX" 
                iconPosition="left"
                onClick={handleDeleteAccount}
              >
                Delete Account
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Save Changes */}
      <div className="flex justify-end space-x-4 pt-6 border-t border-border">
        <Button variant="outline">
          Reset to Defaults
        </Button>
        
        <Button variant="default" iconName="Save" iconPosition="left">
          Save All Changes
        </Button>
      </div>
    </div>
  );
};

export default SettingsTab;