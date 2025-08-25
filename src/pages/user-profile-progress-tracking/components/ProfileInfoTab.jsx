import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ProfileInfoTab = ({ user, onSave }) => {
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    dateOfBirth: user?.dateOfBirth || '',
    location: user?.location || '',
    bio: user?.bio || '',
    primarySport: user?.primarySport || '',
    skillLevel: user?.skillLevel || '',
    trainingGoals: user?.trainingGoals || [],
    availableEquipment: user?.availableEquipment || []
  });

  const [isEditing, setIsEditing] = useState(false);

  const sportOptions = [
    { value: 'basketball', label: 'Basketball' },
    { value: 'soccer', label: 'Soccer' },
    { value: 'tennis', label: 'Tennis' },
    { value: 'volleyball', label: 'Volleyball' },
    { value: 'swimming', label: 'Swimming' },
    { value: 'running', label: 'Running' },
    { value: 'cycling', label: 'Cycling' },
    { value: 'golf', label: 'Golf' }
  ];

  const skillLevelOptions = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
    { value: 'professional', label: 'Professional' }
  ];

  const trainingGoalOptions = [
    { value: 'strength', label: 'Build Strength' },
    { value: 'endurance', label: 'Improve Endurance' },
    { value: 'technique', label: 'Perfect Technique' },
    { value: 'speed', label: 'Increase Speed' },
    { value: 'flexibility', label: 'Enhance Flexibility' },
    { value: 'coordination', label: 'Better Coordination' }
  ];

  const equipmentOptions = [
    { value: 'dumbbells', label: 'Dumbbells' },
    { value: 'resistance_bands', label: 'Resistance Bands' },
    { value: 'yoga_mat', label: 'Yoga Mat' },
    { value: 'kettlebell', label: 'Kettlebell' },
    { value: 'pull_up_bar', label: 'Pull-up Bar' },
    { value: 'medicine_ball', label: 'Medicine Ball' },
    { value: 'foam_roller', label: 'Foam Roller' },
    { value: 'jump_rope', label: 'Jump Rope' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    onSave(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      dateOfBirth: user?.dateOfBirth || '',
      location: user?.location || '',
      bio: user?.bio || '',
      primarySport: user?.primarySport || '',
      skillLevel: user?.skillLevel || '',
      trainingGoals: user?.trainingGoals || [],
      availableEquipment: user?.availableEquipment || []
    });
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      {/* Action Buttons */}
      <div className="flex justify-end space-x-2">
        {!isEditing ? (
          <Button
            variant="outline"
            iconName="Edit"
            iconPosition="left"
            onClick={() => setIsEditing(true)}
          >
            Edit Profile
          </Button>
        ) : (
          <>
            <Button
              variant="outline"
              onClick={handleCancel}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              iconName="Save"
              iconPosition="left"
              onClick={handleSave}
            >
              Save Changes
            </Button>
          </>
        )}
      </div>
      {/* Personal Information */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="User" size={20} className="mr-2" />
          Personal Information
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="First Name"
            type="text"
            value={formData?.firstName}
            onChange={(e) => handleInputChange('firstName', e?.target?.value)}
            disabled={!isEditing}
            required
          />
          
          <Input
            label="Last Name"
            type="text"
            value={formData?.lastName}
            onChange={(e) => handleInputChange('lastName', e?.target?.value)}
            disabled={!isEditing}
            required
          />
          
          <Input
            label="Email Address"
            type="email"
            value={formData?.email}
            onChange={(e) => handleInputChange('email', e?.target?.value)}
            disabled={!isEditing}
            required
          />
          
          <Input
            label="Phone Number"
            type="tel"
            value={formData?.phone}
            onChange={(e) => handleInputChange('phone', e?.target?.value)}
            disabled={!isEditing}
          />
          
          <Input
            label="Date of Birth"
            type="date"
            value={formData?.dateOfBirth}
            onChange={(e) => handleInputChange('dateOfBirth', e?.target?.value)}
            disabled={!isEditing}
          />
          
          <Input
            label="Location"
            type="text"
            value={formData?.location}
            onChange={(e) => handleInputChange('location', e?.target?.value)}
            disabled={!isEditing}
            placeholder="City, Country"
          />
        </div>
        
        <div className="mt-4">
          <label className="block text-sm font-medium text-foreground mb-2">
            Bio
          </label>
          <textarea
            value={formData?.bio}
            onChange={(e) => handleInputChange('bio', e?.target?.value)}
            disabled={!isEditing}
            rows={3}
            className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed resize-none"
            placeholder="Tell us about yourself and your athletic journey..."
          />
        </div>
      </div>
      {/* Sports & Training */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Trophy" size={20} className="mr-2" />
          Sports & Training
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Primary Sport"
            options={sportOptions}
            value={formData?.primarySport}
            onChange={(value) => handleInputChange('primarySport', value)}
            disabled={!isEditing}
            placeholder="Select your primary sport"
          />
          
          <Select
            label="Skill Level"
            options={skillLevelOptions}
            value={formData?.skillLevel}
            onChange={(value) => handleInputChange('skillLevel', value)}
            disabled={!isEditing}
            placeholder="Select your skill level"
          />
        </div>
        
        <div className="mt-4">
          <Select
            label="Training Goals"
            description="Select all that apply to your training objectives"
            options={trainingGoalOptions}
            value={formData?.trainingGoals}
            onChange={(value) => handleInputChange('trainingGoals', value)}
            disabled={!isEditing}
            multiple
            placeholder="Select your training goals"
          />
        </div>
        
        <div className="mt-4">
          <Select
            label="Available Equipment"
            description="Select equipment you have access to for training"
            options={equipmentOptions}
            value={formData?.availableEquipment}
            onChange={(value) => handleInputChange('availableEquipment', value)}
            disabled={!isEditing}
            multiple
            searchable
            placeholder="Select available equipment"
          />
        </div>
      </div>
      {/* Privacy Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Shield" size={20} className="mr-2" />
          Privacy Settings
        </h3>
        
        <div className="space-y-4">
          <Checkbox
            label="Make my profile public"
            description="Allow other users to view your profile and training progress"
            checked={user?.isPublic || false}
            disabled={!isEditing}
          />
          
          <Checkbox
            label="Show my achievements"
            description="Display your badges and milestones on your public profile"
            checked={user?.showAchievements || false}
            disabled={!isEditing}
          />
          
          <Checkbox
            label="Allow tutorial sharing"
            description="Let others share your generated tutorials with proper attribution"
            checked={user?.allowTutorialSharing || false}
            disabled={!isEditing}
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileInfoTab;