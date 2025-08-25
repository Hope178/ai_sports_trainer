import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import PrimaryNavigation from '../../components/ui/PrimaryNavigation';
import Breadcrumb from '../../components/ui/Breadcrumb';
import VideoPlayer from './components/VideoPlayer';
import StepBreakdown from './components/StepBreakdown';
import EquipmentAlternatives from './components/EquipmentAlternatives';
import TutorialActions from './components/TutorialActions';
import ProgressTracker from './components/ProgressTracker';
import ReviewSection from './components/ReviewSection';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AIGeneratedTutorialViewer = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tutorialId = searchParams?.get('id') || 'basketball-shooting-form';

  const [currentTime, setCurrentTime] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [showAnnotations, setShowAnnotations] = useState(true);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [activeTab, setActiveTab] = useState('steps');

  // Mock tutorial data
  const tutorial = {
    id: tutorialId,
    title: "Perfect Basketball Shooting Form - AI Analysis",
    sport: "Basketball",
    difficulty: "Intermediate",
    duration: "8:45",
    description: `Master the fundamentals of basketball shooting with this AI-generated tutorial based on professional player analysis. Learn proper stance, grip, follow-through, and common mistakes to avoid.`,
    videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
    averageRating: 4.7,
    totalRatings: 234,
    views: 12500,
    createdAt: "2025-01-20T10:30:00Z",
    tags: ["Basketball", "Shooting", "Fundamentals", "Form", "Technique"]
  };

  const steps = [
    {
      id: 1,
      title: "Proper Stance and Foot Positioning",
      description: "Establish a balanced shooting stance with feet shoulder-width apart. Your shooting foot should be slightly ahead of your non-shooting foot, creating a stable base for consistent shots.",
      timestamp: 15,
      duration: 45,
      keyPoints: [
        "Feet shoulder-width apart for balance",
        "Shooting foot slightly forward",
        "Weight evenly distributed",
        "Knees slightly bent for power"
      ],
      commonMistakes: [
        "Standing too narrow or too wide",
        "Feet parallel instead of staggered",
        "Leaning too far forward or backward"
      ]
    },
    {
      id: 2,
      title: "Hand Placement and Grip",
      description: "Position your shooting hand under the ball with fingers spread comfortably. Your guide hand should be on the side of the ball, providing support without interfering with the shot.",
      timestamp: 75,
      duration: 60,
      keyPoints: [
        "Shooting hand centered under the ball",
        "Fingers spread for control",
        "Guide hand on the side",
        "Wrist cocked back ready to snap"
      ],
      commonMistakes: [
        "Guide hand pushing the ball",
        "Shooting hand too far to the side",
        "Gripping the ball too tightly"
      ]
    },
    {
      id: 3,
      title: "Shooting Motion and Release",
      description: "Execute a smooth upward motion, extending your shooting arm fully. Release the ball with a gentle snap of the wrist, creating proper backspin for a soft shot.",
      timestamp: 150,
      duration: 75,
      keyPoints: [
        "Smooth upward motion",
        "Full arm extension",
        "Wrist snap for backspin",
        "Follow through with fingers down"
      ],
      commonMistakes: [
        "Rushing the shot motion",
        "Not following through",
        "Side spin instead of backspin"
      ]
    },
    {
      id: 4,
      title: "Follow-Through and Arc",
      description: "Complete your shot with proper follow-through, keeping your wrist relaxed and fingers pointing down. Maintain consistent arc on your shots for optimal trajectory.",
      timestamp: 240,
      duration: 50,
      keyPoints: [
        "Relaxed wrist follow-through",
        "Fingers pointing down",
        "Consistent 45-degree arc",
        "Hold follow-through until ball hits rim"
      ],
      commonMistakes: [
        "Not holding follow-through",
        "Inconsistent arc height",
        "Pulling hand back too quickly"
      ]
    }
  ];

  const equipment = [
    {
      id: 1,
      name: "Basketball",
      category: "Ball",
      icon: "Circle",
      required: true
    },
    {
      id: 2,
      name: "Basketball Hoop",
      category: "Target",
      icon: "Target",
      required: true
    },
    {
      id: 3,
      name: "Court Space",
      category: "Area",
      icon: "Square",
      required: true
    }
  ];

  const alternatives = [
    {
      equipmentId: 1,
      name: "Soccer Ball",
      description: "Practice shooting form with a soccer ball to focus on hand positioning and follow-through without worrying about bouncing.",
      image: "https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg",
      rating: 4.2,
      costSaving: 0,
      effectiveness: 75,
      instructions: "Use a soccer ball to practice your shooting motion. Focus on hand placement and follow-through. The different weight will help you feel the proper motion."
    },
    {
      equipmentId: 2,
      name: "Wall Target",
      description: "Draw or tape a target on a wall at regulation hoop height to practice shooting form and accuracy.",
      image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg",
      rating: 4.0,
      costSaving: 95,
      effectiveness: 60,
      instructions: "Mark a target on a wall 10 feet high. Practice your shooting form aiming at the target. Focus on arc and follow-through."
    },
    {
      equipmentId: 3,
      name: "Driveway/Garage",
      description: "Use any flat surface with enough overhead clearance to practice shooting form.",
      image: "https://images.pexels.com/photos/1029604/pexels-photo-1029604.jpeg",
      rating: 4.5,
      costSaving: 100,
      effectiveness: 85,
      instructions: "Find a space with at least 12 feet of clearance. Practice shooting motion focusing on form rather than making shots."
    }
  ];

  const annotations = [
    {
      x: 35,
      y: 20,
      width: 15,
      height: 25,
      label: "Shooting Hand Position"
    },
    {
      x: 25,
      y: 45,
      width: 35,
      height: 20,
      label: "Proper Stance"
    }
  ];

  const reviews = [
    {
      id: 1,
      userName: "Marcus Johnson",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5,
      title: "Excellent breakdown of shooting fundamentals",
      comment: "This AI-generated tutorial really helped me understand the mechanics of shooting. The step-by-step approach made it easy to identify and fix my form issues. My shooting percentage has improved significantly!",
      date: "2025-01-22T14:30:00Z",
      helpfulCount: 23,
      verified: true
    },
    {
      id: 2,
      userName: "Sarah Chen",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: 4,
      title: "Great for beginners",
      comment: "As someone new to basketball, this tutorial was perfect. The common mistakes section was particularly helpful. I wish there were more practice drills included.",
      date: "2025-01-21T09:15:00Z",
      helpfulCount: 18,
      verified: false
    },
    {
      id: 3,
      userName: "Coach Williams",
      avatar: "https://randomuser.me/api/portraits/men/55.jpg",
      rating: 5,
      title: "Using this with my team",
      comment: "I\'ve been coaching for 15 years and this tutorial captures all the essential elements of proper shooting form. The AI analysis is spot-on. Great resource for players and coaches alike.",
      date: "2025-01-20T16:45:00Z",
      helpfulCount: 31,
      verified: true
    }
  ];

  const breadcrumbItems = [
    { label: 'Dashboard', path: '/dashboard-training-overview' },
    { label: 'Tutorial Library', path: '/tutorial-library-discovery' },
    { label: 'Basketball Shooting Form' }
  ];

  useEffect(() => {
    // Update current step based on video time
    const activeStep = steps?.findIndex((step, index) => {
      const nextStep = steps?.[index + 1];
      return currentTime >= step?.timestamp && (!nextStep || currentTime < nextStep?.timestamp);
    });
    
    if (activeStep !== -1 && activeStep !== currentStep) {
      setCurrentStep(activeStep);
    }
  }, [currentTime, steps, currentStep]);

  const handleTimeUpdate = (time) => {
    setCurrentTime(time);
  };

  const handleStepClick = (timestamp, stepIndex) => {
    setCurrentTime(timestamp);
    setCurrentStep(stepIndex);
  };

  const handleStepComplete = (stepIndex) => {
    if (!completedSteps?.includes(stepIndex)) {
      setCompletedSteps([...completedSteps, stepIndex]);
    }
  };

  const handleResetProgress = () => {
    setCompletedSteps([]);
  };

  const handleBookmark = (bookmarked, note = '') => {
    setIsBookmarked(bookmarked);
    // In a real app, this would save to backend
    console.log('Bookmark status:', bookmarked, 'Note:', note);
  };

  const handleShare = (platform) => {
    // In a real app, this would handle sharing to different platforms
    console.log('Sharing to:', platform);
  };

  const handleRate = (rating) => {
    setUserRating(rating);
    // In a real app, this would save to backend
    console.log('User rating:', rating);
  };

  const handleAddReview = (review) => {
    // In a real app, this would save to backend
    console.log('New review:', review);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PrimaryNavigation />
      <main className="pt-32 md:pt-24 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <Breadcrumb items={breadcrumbItems} />
          
          {/* Tutorial Header */}
          <div className="mb-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                  {tutorial?.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Play" size={14} />
                    <span>{tutorial?.duration}</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Icon name="BarChart3" size={14} />
                    <span>{tutorial?.difficulty}</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Icon name="Eye" size={14} />
                    <span>{tutorial?.views?.toLocaleString()} views</span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={14} className="text-warning fill-current" />
                    <span>{tutorial?.averageRating} ({tutorial?.totalRatings})</span>
                  </div>
                </div>
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/tutorial-library-discovery')}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-4">
              {tutorial?.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {tutorial?.tags?.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Video Player */}
            <div className="lg:col-span-2 space-y-6">
              <VideoPlayer
                videoUrl={tutorial?.videoUrl}
                onTimeUpdate={handleTimeUpdate}
                currentTime={currentTime}
                annotations={annotations}
                showAnnotations={showAnnotations}
              />

              {/* Video Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Button
                    variant={showAnnotations ? "default" : "outline"}
                    size="sm"
                    onClick={() => setShowAnnotations(!showAnnotations)}
                    iconName="Eye"
                    iconPosition="left"
                  >
                    Annotations
                  </Button>
                  
                  <Button variant="outline" size="sm" iconName="Download">
                    Download
                  </Button>
                </div>

                <div className="text-sm text-muted-foreground">
                  Step {currentStep + 1} of {steps?.length}
                </div>
              </div>

              {/* Tutorial Actions */}
              <TutorialActions
                tutorial={tutorial}
                isBookmarked={isBookmarked}
                onBookmark={handleBookmark}
                onShare={handleShare}
                onRate={handleRate}
                userRating={userRating}
              />

              {/* Mobile Tabs */}
              <div className="lg:hidden">
                <div className="flex border-b border-border">
                  {[
                    { id: 'steps', label: 'Steps', icon: 'List' },
                    { id: 'equipment', label: 'Equipment', icon: 'Package' },
                    { id: 'reviews', label: 'Reviews', icon: 'MessageSquare' }
                  ]?.map((tab) => (
                    <button
                      key={tab?.id}
                      onClick={() => setActiveTab(tab?.id)}
                      className={`flex-1 flex items-center justify-center space-x-2 py-3 text-sm font-medium transition-smooth ${
                        activeTab === tab?.id
                          ? 'text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Icon name={tab?.icon} size={16} />
                      <span>{tab?.label}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-6">
                  {activeTab === 'steps' && (
                    <StepBreakdown
                      steps={steps}
                      currentStep={currentStep}
                      onStepClick={handleStepClick}
                      completedSteps={completedSteps}
                    />
                  )}
                  
                  {activeTab === 'equipment' && (
                    <EquipmentAlternatives
                      equipment={equipment}
                      alternatives={alternatives}
                    />
                  )}
                  
                  {activeTab === 'reviews' && (
                    <ReviewSection
                      reviews={reviews}
                      onAddReview={handleAddReview}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Right Column - Desktop Only */}
            <div className="hidden lg:block space-y-6">
              <ProgressTracker
                totalSteps={steps?.length}
                completedSteps={completedSteps}
                currentStep={currentStep}
                onStepComplete={handleStepComplete}
                onResetProgress={handleResetProgress}
              />

              <StepBreakdown
                steps={steps}
                currentStep={currentStep}
                onStepClick={handleStepClick}
                completedSteps={completedSteps}
              />

              <EquipmentAlternatives
                equipment={equipment}
                alternatives={alternatives}
              />
            </div>
          </div>

          {/* Reviews Section - Desktop */}
          <div className="hidden lg:block mt-12">
            <ReviewSection
              reviews={reviews}
              onAddReview={handleAddReview}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default AIGeneratedTutorialViewer;