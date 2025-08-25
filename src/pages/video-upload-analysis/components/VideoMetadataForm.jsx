import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const VideoMetadataForm = ({ onSubmit, isProcessing, selectedFile }) => {
  const [formData, setFormData] = useState({
    sportType: '',
    skillLevel: 3,
    skillFocus: [],
    description: '',
    privacy: 'private',
    equipmentVisible: true
  });

  const [errors, setErrors] = useState({});

  const sportOptions = [
    { value: 'basketball', label: 'Basketball' },
    { value: 'soccer', label: 'Soccer/Football' },
    { value: 'tennis', label: 'Tennis' },
    { value: 'volleyball', label: 'Volleyball' },
    { value: 'baseball', label: 'Baseball' },
    { value: 'swimming', label: 'Swimming' },
    { value: 'running', label: 'Running' },
    { value: 'cycling', label: 'Cycling' },
    { value: 'golf', label: 'Golf' },
    { value: 'martial-arts', label: 'Martial Arts' },
    { value: 'gymnastics', label: 'Gymnastics' },
    { value: 'other', label: 'Other' }
  ];

  const skillFocusOptions = [
    { value: 'technique', label: 'Technique' },
    { value: 'form', label: 'Form' },
    { value: 'speed', label: 'Speed' },
    { value: 'accuracy', label: 'Accuracy' },
    { value: 'power', label: 'Power' },
    { value: 'endurance', label: 'Endurance' },
    { value: 'coordination', label: 'Coordination' },
    { value: 'balance', label: 'Balance' },
    { value: 'flexibility', label: 'Flexibility' },
    { value: 'strategy', label: 'Strategy' }
  ];

  const privacyOptions = [
    { value: 'private', label: 'Private - Only visible to me' },
    { value: 'public', label: 'Public - Visible to community' }
  ];

  const skillLevels = [
    { value: 1, label: 'Beginner', description: 'Just starting out' },
    { value: 2, label: 'Novice', description: 'Some basic experience' },
    { value: 3, label: 'Intermediate', description: 'Regular practice' },
    { value: 4, label: 'Advanced', description: 'Competitive level' },
    { value: 5, label: 'Expert', label: 'Professional/Elite' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSkillFocusChange = (skill) => {
    setFormData(prev => ({
      ...prev,
      skillFocus: prev?.skillFocus?.includes(skill)
        ? prev?.skillFocus?.filter(s => s !== skill)
        : [...prev?.skillFocus, skill]
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.sportType) {
      newErrors.sportType = 'Please select a sport type';
    }
    
    if (formData?.skillFocus?.length === 0) {
      newErrors.skillFocus = 'Please select at least one skill focus area';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const getSkillLevelLabel = (level) => {
    const skillLevel = skillLevels?.find(s => s?.value === level);
    return skillLevel ? skillLevel?.label : 'Intermediate';
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="Settings" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Video Details</h3>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Sport Type */}
        <Select
          label="Sport Type"
          placeholder="Select your sport"
          options={sportOptions}
          value={formData?.sportType}
          onChange={(value) => handleInputChange('sportType', value)}
          error={errors?.sportType}
          required
          searchable
        />

        {/* Skill Level */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">
            Current Skill Level
          </label>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Beginner</span>
              <span className="text-sm font-medium text-primary">
                {getSkillLevelLabel(formData?.skillLevel)}
              </span>
              <span className="text-sm text-muted-foreground">Expert</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={formData?.skillLevel}
              onChange={(e) => handleInputChange('skillLevel', parseInt(e?.target?.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
          </div>
        </div>

        {/* Skill Focus */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">
            Skill Focus Areas *
          </label>
          <p className="text-xs text-muted-foreground">
            Select areas you want to improve (choose multiple)
          </p>
          <div className="flex flex-wrap gap-2">
            {skillFocusOptions?.map((skill) => (
              <button
                key={skill?.value}
                type="button"
                onClick={() => handleSkillFocusChange(skill?.value)}
                className={`
                  px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 focus-ring
                  ${formData?.skillFocus?.includes(skill?.value)
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                  }
                `}
              >
                {skill?.label}
              </button>
            ))}
          </div>
          {errors?.skillFocus && (
            <p className="text-xs text-error">{errors?.skillFocus}</p>
          )}
        </div>

        {/* Description */}
        <Input
          label="Description (Optional)"
          type="text"
          placeholder="Describe what you're working on or any specific concerns..."
          value={formData?.description}
          onChange={(e) => handleInputChange('description', e?.target?.value)}
          description="Help our AI provide more targeted feedback"
        />

        {/* Privacy Settings */}
        <Select
          label="Privacy Setting"
          options={privacyOptions}
          value={formData?.privacy}
          onChange={(value) => handleInputChange('privacy', value)}
        />

        {/* Equipment Visibility */}
        <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
          <div className="flex-1">
            <h4 className="text-sm font-medium text-foreground">Equipment Alternatives</h4>
            <p className="text-xs text-muted-foreground mt-1">
              Show alternative exercises for limited equipment scenarios
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleInputChange('equipmentVisible', !formData?.equipmentVisible)}
            className={`
              relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-ring
              ${formData?.equipmentVisible ? 'bg-primary' : 'bg-muted'}
            `}
          >
            <span
              className={`
                inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                ${formData?.equipmentVisible ? 'translate-x-6' : 'translate-x-1'}
              `}
            />
          </button>
        </div>

        {/* Submit Button */}
        <div className="pt-4 border-t border-border">
          <Button
            type="submit"
            variant="default"
            loading={isProcessing}
            disabled={!selectedFile || isProcessing}
            iconName="Zap"
            iconPosition="left"
            fullWidth
          >
            {isProcessing ? 'Analyzing Video...' : 'Start AI Analysis'}
          </Button>
          
          {selectedFile && (
            <p className="text-xs text-muted-foreground text-center mt-2">
              Ready to analyze: {selectedFile?.name}
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default VideoMetadataForm;