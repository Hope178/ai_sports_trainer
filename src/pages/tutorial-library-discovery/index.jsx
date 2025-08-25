import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import PrimaryNavigation from '../../components/ui/PrimaryNavigation';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Component imports
import FilterChips from './components/FilterChips';
import TutorialCard from './components/TutorialCard';
import CategorySidebar from './components/CategorySidebar';
import SearchFilters from './components/SearchFilters';
import RecommendationsSection from './components/RecommendationsSection';
import CategoryTabs from './components/CategoryTabs';
import SortDropdown from './components/SortDropdown';
import LoadingSkeleton from './components/LoadingSkeleton';

const TutorialLibraryDiscovery = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentSort, setCurrentSort] = useState('relevance');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [tutorials, setTutorials] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  // Mock data
  const categories = [
    {
      id: 'basketball',
      name: 'Basketball',
      icon: 'Circle',
      count: 342,
      subcategories: [
        { id: 'shooting', name: 'Shooting', count: 89 },
        { id: 'dribbling', name: 'Dribbling', count: 76 },
        { id: 'defense', name: 'Defense', count: 54 },
        { id: 'passing', name: 'Passing', count: 43 }
      ]
    },
    {
      id: 'football',
      name: 'Football',
      icon: 'Zap',
      count: 298,
      subcategories: [
        { id: 'throwing', name: 'Throwing', count: 67 },
        { id: 'catching', name: 'Catching', count: 58 },
        { id: 'running', name: 'Running', count: 45 },
        { id: 'blocking', name: 'Blocking', count: 38 }
      ]
    },
    {
      id: 'soccer',
      name: 'Soccer',
      icon: 'Target',
      count: 256,
      subcategories: [
        { id: 'kicking', name: 'Kicking', count: 72 },
        { id: 'dribbling', name: 'Dribbling', count: 61 },
        { id: 'goalkeeping', name: 'Goalkeeping', count: 34 }
      ]
    },
    {
      id: 'tennis',
      name: 'Tennis',
      icon: 'Activity',
      count: 189,
      subcategories: [
        { id: 'forehand', name: 'Forehand', count: 45 },
        { id: 'backhand', name: 'Backhand', count: 42 },
        { id: 'serve', name: 'Serve', count: 38 }
      ]
    },
    {
      id: 'baseball',
      name: 'Baseball',
      icon: 'Circle',
      count: 167,
      subcategories: [
        { id: 'batting', name: 'Batting', count: 56 },
        { id: 'pitching', name: 'Pitching', count: 48 },
        { id: 'fielding', name: 'Fielding', count: 35 }
      ]
    }
  ];

  const mockTutorials = [
    {
      id: 1,
      title: "Perfect Basketball Free Throw Technique",
      thumbnail: "https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg",
      category: "Basketball",
      difficulty: "Beginner",
      instructor: "Coach Mike Johnson",
      duration: "8:45",
      rating: 4.8,
      reviews: 234,
      views: "12.5K",
      createdAt: "2 days ago",
      equipment: ["Basketball", "Hoop"],
      isBookmarked: false
    },
    {
      id: 2,
      title: "Advanced Football Quarterback Footwork",
      thumbnail: "https://images.pexels.com/photos/1618200/pexels-photo-1618200.jpeg",
      category: "Football",
      difficulty: "Advanced",
      instructor: "Coach Sarah Williams",
      duration: "12:30",
      rating: 4.9,
      reviews: 189,
      views: "8.7K",
      createdAt: "1 week ago",
      equipment: ["Football", "Cones"],
      isBookmarked: true
    },
    {
      id: 3,
      title: "Soccer Ball Control Drills for Beginners",
      thumbnail: "https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg",
      category: "Soccer",
      difficulty: "Beginner",
      instructor: "Coach David Martinez",
      duration: "6:15",
      rating: 4.6,
      reviews: 156,
      views: "15.2K",
      createdAt: "3 days ago",
      equipment: ["Soccer Ball", "Cones"],
      isBookmarked: false
    },
    {
      id: 4,
      title: "Tennis Serve Power and Accuracy",
      thumbnail: "https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg",
      category: "Tennis",
      difficulty: "Intermediate",
      instructor: "Coach Lisa Chen",
      duration: "10:20",
      rating: 4.7,
      reviews: 98,
      views: "6.3K",
      createdAt: "5 days ago",
      equipment: ["Tennis Racket", "Tennis Balls"],
      isBookmarked: false
    },
    {
      id: 5,
      title: "Baseball Batting Stance and Swing",
      thumbnail: "https://images.pexels.com/photos/1661950/pexels-photo-1661950.jpeg",
      category: "Baseball",
      difficulty: "Intermediate",
      instructor: "Coach Tom Rodriguez",
      duration: "9:45",
      rating: 4.5,
      reviews: 87,
      views: "4.9K",
      createdAt: "1 week ago",
      equipment: ["Baseball Bat", "Baseball"],
      isBookmarked: true
    },
    {
      id: 6,
      title: "Volleyball Spike Technique Mastery",
      thumbnail: "https://images.pexels.com/photos/1263348/pexels-photo-1263348.jpeg",
      category: "Volleyball",
      difficulty: "Advanced",
      instructor: "Coach Anna Thompson",
      duration: "11:15",
      rating: 4.8,
      reviews: 145,
      views: "7.8K",
      createdAt: "4 days ago",
      equipment: ["Volleyball", "Net"],
      isBookmarked: false
    },
    {
      id: 7,
      title: "Swimming Freestyle Stroke Improvement",
      thumbnail: "https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg",
      category: "Swimming",
      difficulty: "Intermediate",
      instructor: "Coach Mark Wilson",
      duration: "7:30",
      rating: 4.6,
      reviews: 112,
      views: "9.1K",
      createdAt: "6 days ago",
      equipment: ["Pool Access"],
      isBookmarked: false
    },
    {
      id: 8,
      title: "Running Form and Breathing Techniques",
      thumbnail: "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg",
      category: "Running",
      difficulty: "Beginner",
      instructor: "Coach Jennifer Lee",
      duration: "5:45",
      rating: 4.4,
      reviews: 203,
      views: "18.6K",
      createdAt: "2 weeks ago",
      equipment: ["Running Shoes"],
      isBookmarked: true
    }
  ];

  const recommendations = [
    {
      id: 101,
      title: "Basketball Crossover Dribble Mastery",
      thumbnail: "https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg",
      category: "Basketball",
      instructor: "Coach Alex Turner",
      duration: "7:20",
      rating: 4.9,
      reviews: 167,
      views: "11.2K",
      matchReason: "Based on your uploads"
    },
    {
      id: 102,
      title: "Football Route Running Precision",
      thumbnail: "https://images.pexels.com/photos/1618200/pexels-photo-1618200.jpeg",
      category: "Football",
      instructor: "Coach Ryan Davis",
      duration: "9:15",
      rating: 4.7,
      reviews: 134,
      views: "8.9K",
      matchReason: "Similar to your favorites"
    },
    {
      id: 103,
      title: "Soccer First Touch Training",
      thumbnail: "https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg",
      category: "Soccer",
      instructor: "Coach Maria Santos",
      duration: "6:45",
      rating: 4.8,
      reviews: 198,
      views: "13.7K",
      matchReason: "Popular in your area"
    }
  ];

  const breadcrumbItems = [
    { label: 'Dashboard', path: '/dashboard-training-overview' },
    { label: 'Tutorial Library' }
  ];

  // Get search query from URL params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params?.get('search');
    if (search) {
      setSearchQuery(search);
      // Add search filter
      setActiveFilters([{ type: 'search', label: `"${search}"`, value: search }]);
    }
  }, [location?.search]);

  // Load initial tutorials
  useEffect(() => {
    loadTutorials(true);
  }, [selectedCategory, currentSort, searchQuery]);

  const loadTutorials = useCallback(async (reset = false) => {
    if (reset) {
      setIsLoading(true);
      setPage(1);
    } else {
      setIsLoadingMore(true);
    }

    // Simulate API call
    setTimeout(() => {
      let filteredTutorials = [...mockTutorials];
      
      // Apply search filter
      if (searchQuery) {
        filteredTutorials = filteredTutorials?.filter(tutorial =>
          tutorial?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
          tutorial?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
          tutorial?.instructor?.toLowerCase()?.includes(searchQuery?.toLowerCase())
        );
      }
      
      // Apply category filter
      if (selectedCategory) {
        const category = categories?.find(cat => cat?.id === selectedCategory);
        if (category) {
          filteredTutorials = filteredTutorials?.filter(tutorial =>
            tutorial?.category?.toLowerCase() === category?.name?.toLowerCase()
          );
        }
      }
      
      // Apply sorting
      switch (currentSort) {
        case 'popularity':
          filteredTutorials?.sort((a, b) => parseInt(b?.views?.replace('K', '000')?.replace('.', '')) - parseInt(a?.views?.replace('K', '000')?.replace('.', '')));
          break;
        case 'rating':
          filteredTutorials?.sort((a, b) => b?.rating - a?.rating);
          break;
        case 'newest':
          filteredTutorials?.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          break;
        case 'duration-short':
          filteredTutorials?.sort((a, b) => {
            const aDuration = parseInt(a?.duration?.split(':')?.[0]) * 60 + parseInt(a?.duration?.split(':')?.[1]);
            const bDuration = parseInt(b?.duration?.split(':')?.[0]) * 60 + parseInt(b?.duration?.split(':')?.[1]);
            return aDuration - bDuration;
          });
          break;
        case 'duration-long':
          filteredTutorials?.sort((a, b) => {
            const aDuration = parseInt(a?.duration?.split(':')?.[0]) * 60 + parseInt(a?.duration?.split(':')?.[1]);
            const bDuration = parseInt(b?.duration?.split(':')?.[0]) * 60 + parseInt(b?.duration?.split(':')?.[1]);
            return bDuration - aDuration;
          });
          break;
        default:
          // relevance - keep original order
          break;
      }
      
      if (reset) {
        setTutorials(filteredTutorials);
        setIsLoading(false);
      } else {
        setTutorials(prev => [...prev, ...filteredTutorials?.slice(8)]);
        setIsLoadingMore(false);
      }
      
      setHasMore(filteredTutorials?.length > (reset ? 8 : tutorials?.length + 8));
    }, 1000);
  }, [selectedCategory, currentSort, searchQuery, tutorials?.length]);

  const handleCategorySelect = (categoryId, subcategoryId = null) => {
    setSelectedCategory(categoryId);
    setIsSidebarOpen(false);
    
    // Update active filters
    const newFilters = activeFilters?.filter(filter => filter?.type !== 'category');
    if (categoryId) {
      const category = categories?.find(cat => cat?.id === categoryId);
      if (category) {
        newFilters?.push({
          type: 'category',
          label: category?.name,
          value: categoryId
        });
      }
    }
    setActiveFilters(newFilters);
  };

  const handleSortChange = (sortValue) => {
    setCurrentSort(sortValue);
  };

  const handleApplyFilters = (filters) => {
    const newActiveFilters = [];
    
    Object.entries(filters)?.forEach(([key, value]) => {
      if (value && value !== '' && !(Array.isArray(value) && value?.length === 0)) {
        if (key === 'equipment' && Array.isArray(value)) {
          value?.forEach(equipment => {
            newActiveFilters?.push({
              type: 'equipment',
              label: equipment,
              value: equipment
            });
          });
        } else {
          let label = value;
          if (key === 'sport') {
            const option = categories?.find(cat => cat?.id === value);
            label = option ? option?.name : value;
          }
          
          newActiveFilters?.push({
            type: key,
            label: typeof label === 'string' ? label : String(label),
            value: value
          });
        }
      }
    });
    
    setActiveFilters(newActiveFilters);
  };

  const handleRemoveFilter = (filterToRemove) => {
    setActiveFilters(prev => prev?.filter(filter => 
      !(filter?.type === filterToRemove?.type && filter?.value === filterToRemove?.value)
    ));
    
    if (filterToRemove?.type === 'category') {
      setSelectedCategory(null);
    }
    
    if (filterToRemove?.type === 'search') {
      setSearchQuery('');
      navigate('/tutorial-library-discovery', { replace: true });
    }
  };

  const handleClearAllFilters = () => {
    setActiveFilters([]);
    setSelectedCategory(null);
    setSearchQuery('');
    navigate('/tutorial-library-discovery', { replace: true });
  };

  const handleBookmark = (tutorialId, isBookmarked) => {
    setTutorials(prev => prev?.map(tutorial =>
      tutorial?.id === tutorialId
        ? { ...tutorial, isBookmarked }
        : tutorial
    ));
  };

  const handleLoadMore = () => {
    if (!isLoadingMore && hasMore) {
      setPage(prev => prev + 1);
      loadTutorials(false);
    }
  };

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement?.scrollTop
        >= document.documentElement?.offsetHeight - 1000
      ) {
        handleLoadMore();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLoadingMore, hasMore]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PrimaryNavigation />
      <div className="flex">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block">
          <CategorySidebar
            categories={categories}
            selectedCategory={selectedCategory}
            onCategorySelect={handleCategorySelect}
            isOpen={true}
            onToggle={() => {}}
          />
        </div>
        
        {/* Mobile Sidebar */}
        <CategorySidebar
          categories={categories}
          selectedCategory={selectedCategory}
          onCategorySelect={handleCategorySelect}
          isOpen={isSidebarOpen}
          onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        />
        
        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          <div className="px-4 lg:px-6 py-6">
            <Breadcrumb items={breadcrumbItems} />
            
            {/* Page Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">
                  Tutorial Library
                </h1>
                <p className="text-muted-foreground">
                  Discover training content across all sports and skill levels
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                {/* Mobile Category Toggle */}
                <Button
                  variant="outline"
                  onClick={() => setIsSidebarOpen(true)}
                  className="lg:hidden"
                  iconName="Menu"
                  iconPosition="left"
                >
                  Categories
                </Button>
                
                {/* Filters Button */}
                <Button
                  variant="outline"
                  onClick={() => setIsFiltersOpen(true)}
                  iconName="Filter"
                  iconPosition="left"
                >
                  <span className="hidden sm:inline">Filters</span>
                </Button>
                
                {/* Sort Dropdown */}
                <SortDropdown
                  currentSort={currentSort}
                  onSortChange={handleSortChange}
                />
              </div>
            </div>
            
            {/* Active Filters */}
            <FilterChips
              activeFilters={activeFilters}
              onRemoveFilter={handleRemoveFilter}
              onClearAll={handleClearAllFilters}
            />
            
            {/* Category Tabs - Mobile */}
            <div className="lg:hidden mb-6">
              <CategoryTabs
                categories={categories}
                activeCategory={selectedCategory}
                onCategoryChange={handleCategorySelect}
              />
            </div>
            
            {/* Recommendations */}
            {!searchQuery && !selectedCategory && activeFilters?.length === 0 && (
              <RecommendationsSection recommendations={recommendations} />
            )}
            
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  {searchQuery ? `Search results for "${searchQuery}"` : 
                   selectedCategory ? `${categories?.find(cat => cat?.id === selectedCategory)?.name} Tutorials` : 
                   'All Tutorials'}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {isLoading ? 'Loading...' : `${tutorials?.length} tutorials found`}
                </p>
              </div>
            </div>
            
            {/* Tutorial Grid */}
            {isLoading ? (
              <LoadingSkeleton count={8} />
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                  {tutorials?.map((tutorial) => (
                    <TutorialCard
                      key={tutorial?.id}
                      tutorial={tutorial}
                      onBookmark={handleBookmark}
                    />
                  ))}
                </div>
                
                {/* Load More */}
                {isLoadingMore && (
                  <LoadingSkeleton count={4} />
                )}
                
                {!hasMore && tutorials?.length > 0 && (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">
                      You've reached the end of the results
                    </p>
                  </div>
                )}
                
                {tutorials?.length === 0 && !isLoading && (
                  <div className="text-center py-12">
                    <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      No tutorials found
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Try adjusting your search criteria or browse different categories
                    </p>
                    <Button
                      variant="outline"
                      onClick={handleClearAllFilters}
                    >
                      Clear all filters
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      {/* Search Filters Drawer */}
      <SearchFilters
        isOpen={isFiltersOpen}
        onClose={() => setIsFiltersOpen(false)}
        onApplyFilters={handleApplyFilters}
        currentFilters={{}}
      />
      {/* Mobile Navigation Spacer */}
      <div className="h-16 md:h-0" />
    </div>
  );
};

export default TutorialLibraryDiscovery;