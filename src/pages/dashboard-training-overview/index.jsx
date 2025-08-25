import React from 'react';
import Header from '../../components/ui/Header';
import PrimaryNavigation from '../../components/ui/PrimaryNavigation';
import WelcomeSection from './components/WelcomeSection';
import ProgressCards from './components/ProgressCards';
import RecentActivity from './components/RecentActivity';
import QuickActions from './components/QuickActions';
import RecommendedTutorials from './components/RecommendedTutorials';
import EquipmentFreeWorkouts from './components/EquipmentFreeWorkouts';

const DashboardTrainingOverview = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PrimaryNavigation />
      
      <main className="pt-32 md:pt-28 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          {/* Desktop Layout */}
          <div className="hidden lg:grid lg:grid-cols-12 lg:gap-6">
            {/* Main Content - Left Column */}
            <div className="lg:col-span-8 space-y-6">
              <WelcomeSection />
              <ProgressCards />
              <RecentActivity />
              <RecommendedTutorials />
              <EquipmentFreeWorkouts />
            </div>
            
            {/* Sidebar - Right Column */}
            <div className="lg:col-span-4">
              <div className="sticky top-32">
                <QuickActions />
              </div>
            </div>
          </div>

          {/* Mobile/Tablet Layout */}
          <div className="lg:hidden space-y-6">
            <WelcomeSection />
            <ProgressCards />
            <QuickActions />
            <RecentActivity />
            <RecommendedTutorials />
            <EquipmentFreeWorkouts />
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardTrainingOverview;