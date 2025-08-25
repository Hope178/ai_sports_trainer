import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const ProgressAnalyticsTab = () => {
  const [dateRange, setDateRange] = useState('30');
  const [selectedMetric, setSelectedMetric] = useState('overall');

  const dateRangeOptions = [
    { value: '7', label: 'Last 7 days' },
    { value: '30', label: 'Last 30 days' },
    { value: '90', label: 'Last 3 months' },
    { value: '365', label: 'Last year' }
  ];

  const metricOptions = [
    { value: 'overall', label: 'Overall Progress' },
    { value: 'technique', label: 'Technique Score' },
    { value: 'strength', label: 'Strength Training' },
    { value: 'endurance', label: 'Endurance' },
    { value: 'flexibility', label: 'Flexibility' }
  ];

  // Mock data for progress over time
  const progressData = [
    { date: '2025-07-26', score: 65, technique: 60, strength: 70, endurance: 65, flexibility: 60 },
    { date: '2025-07-29', score: 68, technique: 65, strength: 72, endurance: 67, flexibility: 62 },
    { date: '2025-08-01', score: 72, technique: 70, strength: 75, endurance: 70, flexibility: 65 },
    { date: '2025-08-04', score: 75, technique: 73, strength: 78, endurance: 72, flexibility: 68 },
    { date: '2025-08-07', score: 78, technique: 76, strength: 80, endurance: 75, flexibility: 70 },
    { date: '2025-08-10', score: 80, technique: 78, strength: 82, endurance: 78, flexibility: 72 },
    { date: '2025-08-13', score: 82, technique: 80, strength: 85, endurance: 80, flexibility: 75 },
    { date: '2025-08-16', score: 85, technique: 83, strength: 87, endurance: 82, flexibility: 78 },
    { date: '2025-08-19', score: 87, technique: 85, strength: 90, endurance: 85, flexibility: 80 },
    { date: '2025-08-22', score: 89, technique: 87, strength: 92, endurance: 87, flexibility: 82 },
    { date: '2025-08-25', score: 91, technique: 89, strength: 94, endurance: 89, flexibility: 85 }
  ];

  // Mock data for skill distribution
  const skillData = [
    { name: 'Technique', value: 89, color: '#1E40AF' },
    { name: 'Strength', value: 94, color: '#10B981' },
    { name: 'Endurance', value: 89, color: '#F59E0B' },
    { name: 'Flexibility', value: 85, color: '#EF4444' },
    { name: 'Coordination', value: 87, color: '#8B5CF6' }
  ];

  // Mock data for weekly activity
  const weeklyData = [
    { day: 'Mon', sessions: 2, duration: 45 },
    { day: 'Tue', sessions: 1, duration: 30 },
    { day: 'Wed', sessions: 3, duration: 60 },
    { day: 'Thu', sessions: 2, duration: 40 },
    { day: 'Fri', sessions: 1, duration: 25 },
    { day: 'Sat', sessions: 4, duration: 80 },
    { day: 'Sun', sessions: 2, duration: 50 }
  ];

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getMetricValue = (data, metric) => {
    return metric === 'overall' ? data?.score : data?.[metric];
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Select
          label="Date Range"
          options={dateRangeOptions}
          value={dateRange}
          onChange={setDateRange}
          className="sm:w-48"
        />
        
        <Select
          label="Metric"
          options={metricOptions}
          value={selectedMetric}
          onChange={setSelectedMetric}
          className="sm:w-48"
        />
      </div>
      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Overall Score</p>
              <p className="text-2xl font-bold text-foreground">91</p>
            </div>
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="TrendingUp" size={20} className="text-primary" />
            </div>
          </div>
          <div className="flex items-center mt-2">
            <Icon name="ArrowUp" size={14} className="text-success mr-1" />
            <span className="text-sm text-success">+12% from last month</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Sessions</p>
              <p className="text-2xl font-bold text-foreground">47</p>
            </div>
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="Activity" size={20} className="text-success" />
            </div>
          </div>
          <div className="flex items-center mt-2">
            <Icon name="ArrowUp" size={14} className="text-success mr-1" />
            <span className="text-sm text-success">+8% from last month</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Hours</p>
              <p className="text-2xl font-bold text-foreground">23.5</p>
            </div>
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
              <Icon name="Clock" size={20} className="text-warning" />
            </div>
          </div>
          <div className="flex items-center mt-2">
            <Icon name="ArrowUp" size={14} className="text-success mr-1" />
            <span className="text-sm text-success">+15% from last month</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Streak</p>
              <p className="text-2xl font-bold text-foreground">12</p>
            </div>
            <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center">
              <Icon name="Flame" size={20} className="text-error" />
            </div>
          </div>
          <div className="flex items-center mt-2">
            <Icon name="ArrowUp" size={14} className="text-success mr-1" />
            <span className="text-sm text-success">Personal best!</span>
          </div>
        </div>
      </div>
      {/* Progress Chart */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="TrendingUp" size={20} className="mr-2" />
          Progress Over Time
        </h3>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="date" 
                tickFormatter={formatDate}
                stroke="var(--color-muted-foreground)"
              />
              <YAxis 
                domain={[0, 100]}
                stroke="var(--color-muted-foreground)"
              />
              <Tooltip 
                labelFormatter={(value) => formatDate(value)}
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey={selectedMetric === 'overall' ? 'score' : selectedMetric}
                stroke="var(--color-primary)" 
                strokeWidth={3}
                dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: 'var(--color-primary)', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skill Distribution */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
            <Icon name="Target" size={20} className="mr-2" />
            Skill Distribution
          </h3>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={skillData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {skillData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => [`${value}%`, 'Score']}
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-2 gap-2 mt-4">
            {skillData?.map((skill, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: skill?.color }}
                />
                <span className="text-sm text-muted-foreground">{skill?.name}</span>
                <span className="text-sm font-medium text-foreground ml-auto">{skill?.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Activity */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
            <Icon name="Calendar" size={20} className="mr-2" />
            Weekly Activity
          </h3>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="day" 
                  stroke="var(--color-muted-foreground)"
                />
                <YAxis 
                  stroke="var(--color-muted-foreground)"
                />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'sessions' ? `${value} sessions` : `${value} minutes`,
                    name === 'sessions' ? 'Sessions' : 'Duration'
                  ]}
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="sessions" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      {/* Recent Improvements */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Award" size={20} className="mr-2" />
          Recent Improvements
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-4 p-4 bg-success/5 border border-success/20 rounded-lg">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="TrendingUp" size={20} className="text-success" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Strength Training</p>
              <p className="text-sm text-muted-foreground">Improved by 8 points this week</p>
            </div>
            <div className="text-success font-semibold">+8</div>
          </div>
          
          <div className="flex items-center space-x-4 p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Target" size={20} className="text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Technique Score</p>
              <p className="text-sm text-muted-foreground">Reached new personal best</p>
            </div>
            <div className="text-primary font-semibold">+6</div>
          </div>
          
          <div className="flex items-center space-x-4 p-4 bg-warning/5 border border-warning/20 rounded-lg">
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
              <Icon name="Zap" size={20} className="text-warning" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Flexibility</p>
              <p className="text-sm text-muted-foreground">Consistent daily practice paying off</p>
            </div>
            <div className="text-warning font-semibold">+5</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressAnalyticsTab;