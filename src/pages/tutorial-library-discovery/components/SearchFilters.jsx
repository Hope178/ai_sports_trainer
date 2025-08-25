import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Input from '../../../components/ui/Input';

const SearchFilters = ({ isOpen, onClose, onApplyFilters, currentFilters }) => {
  const [filters, setFilters] = useState({
    sport: currentFilters?.sport || '',
    difficulty: currentFilters?.difficulty || '',
    duration: currentFilters?.duration || '',
    equipment: currentFilters?.equipment || [],
    instructor: currentFilters?.instructor || '',
    rating: currentFilters?.rating || '',
    videoQuality: currentFilters?.videoQuality || '',
    dateRange: currentFilters?.dateRange || '',
    ...currentFilters
  });

  const sportOptions = [
    { value: '', label: 'All Sports' },
    { value: 'basketball', label: 'Basketball' },
    { value: 'football', label: 'Football' },
    { value: 'soccer', label: 'Soccer' },
    { value: 'tennis', label: 'Tennis' },
    { value: 'baseball', label: 'Baseball' },
    { value: 'volleyball', label: 'Volleyball' },
    { value: 'swimming', label: 'Swimming' },
    { value: 'running', label: 'Running' }
  ];

  const difficultyOptions = [
    { value: '', label: 'All Levels' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  const durationOptions = [
    { value: '', label: 'Any Duration' },
    { value: '0-5', label: 'Under 5 minutes' },
    { value: '5-15', label: '5-15 minutes' },
    { value: '15-30', label: '15-30 minutes' },
    { value: '30+', label: 'Over 30 minutes' }
  ];

  const ratingOptions = [
    { value: '', label: 'Any Rating' },
    { value: '4+', label: '4+ Stars' },
    { value: '3+', label: '3+ Stars' },
    { value: '2+', label: '2+ Stars' }
  ];

  const qualityOptions = [
    { value: '', label: 'Any Quality' },
    { value: '4k', label: '4K Ultra HD' },
    { value: '1080p', label: '1080p HD' },
    { value: '720p', label: '720p HD' }
  ];

  const dateOptions = [
    { value: '', label: 'Any Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'year', label: 'This Year' }
  ];

  const equipmentList = [
    'No Equipment',
    'Basketball',
    'Football',
    'Soccer Ball',
    'Tennis Racket',
    'Dumbbells',
    'Resistance Bands',
    'Yoga Mat',
    'Cones',
    'Agility Ladder'
  ];

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleEquipmentChange = (equipment, checked) => {
    setFilters(prev => ({
      ...prev,
      equipment: checked
        ? [...prev?.equipment, equipment]
        : prev?.equipment?.filter(item => item !== equipment)
    }));
  };

  const handleApply = () => {
    onApplyFilters(filters);
    onClose();
  };

  const handleReset = () => {
    const resetFilters = {
      sport: '',
      difficulty: '',
      duration: '',
      equipment: [],
      instructor: '',
      rating: '',
      videoQuality: '',
      dateRange: ''
    };
    setFilters(resetFilters);
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50"
          onClick={onClose}
        />
      )}
      {/* Filter Panel */}
      <div className={`
        fixed top-0 right-0 h-full w-full max-w-md bg-card border-l border-border z-50
        transform transition-transform duration-300
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        overflow-y-auto scrollbar-thin
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border sticky top-0 bg-card z-10">
          <h2 className="text-lg font-semibold text-foreground">Advanced Filters</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-smooth"
          >
            <Icon name="X" size={20} />
          </button>
        </div>
        
        {/* Filter Content */}
        <div className="p-4 space-y-6">
          {/* Sport */}
          <div>
            <Select
              label="Sport"
              options={sportOptions}
              value={filters?.sport}
              onChange={(value) => handleFilterChange('sport', value)}
              className="mb-4"
            />
          </div>
          
          {/* Difficulty */}
          <div>
            <Select
              label="Difficulty Level"
              options={difficultyOptions}
              value={filters?.difficulty}
              onChange={(value) => handleFilterChange('difficulty', value)}
              className="mb-4"
            />
          </div>
          
          {/* Duration */}
          <div>
            <Select
              label="Video Duration"
              options={durationOptions}
              value={filters?.duration}
              onChange={(value) => handleFilterChange('duration', value)}
              className="mb-4"
            />
          </div>
          
          {/* Rating */}
          <div>
            <Select
              label="Minimum Rating"
              options={ratingOptions}
              value={filters?.rating}
              onChange={(value) => handleFilterChange('rating', value)}
              className="mb-4"
            />
          </div>
          
          {/* Video Quality */}
          <div>
            <Select
              label="Video Quality"
              options={qualityOptions}
              value={filters?.videoQuality}
              onChange={(value) => handleFilterChange('videoQuality', value)}
              className="mb-4"
            />
          </div>
          
          {/* Date Range */}
          <div>
            <Select
              label="Upload Date"
              options={dateOptions}
              value={filters?.dateRange}
              onChange={(value) => handleFilterChange('dateRange', value)}
              className="mb-4"
            />
          </div>
          
          {/* Instructor */}
          <div>
            <Input
              label="Instructor Name"
              type="text"
              placeholder="Search by instructor..."
              value={filters?.instructor}
              onChange={(e) => handleFilterChange('instructor', e?.target?.value)}
              className="mb-4"
            />
          </div>
          
          {/* Equipment */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Equipment Required
            </label>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {equipmentList?.map((equipment) => (
                <Checkbox
                  key={equipment}
                  label={equipment}
                  checked={filters?.equipment?.includes(equipment)}
                  onChange={(e) => handleEquipmentChange(equipment, e?.target?.checked)}
                />
              ))}
            </div>
          </div>
        </div>
        
        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-card border-t border-border p-4">
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handleReset}
              className="flex-1"
            >
              Reset
            </Button>
            <Button
              onClick={handleApply}
              className="flex-1"
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchFilters;