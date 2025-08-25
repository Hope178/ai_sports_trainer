import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import UserProfileProgressTracking from './pages/user-profile-progress-tracking';
import TutorialLibraryDiscovery from './pages/tutorial-library-discovery';
import VideoUploadAnalysis from './pages/video-upload-analysis';
import AIGeneratedTutorialViewer from './pages/ai-generated-tutorial-viewer';
import UserRegistrationLogin from './pages/user-registration-login';
import DashboardTrainingOverview from './pages/dashboard-training-overview';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AIGeneratedTutorialViewer />} />
        <Route path="/user-profile-progress-tracking" element={<UserProfileProgressTracking />} />
        <Route path="/tutorial-library-discovery" element={<TutorialLibraryDiscovery />} />
        <Route path="/video-upload-analysis" element={<VideoUploadAnalysis />} />
        <Route path="/ai-generated-tutorial-viewer" element={<AIGeneratedTutorialViewer />} />
        <Route path="/user-registration-login" element={<UserRegistrationLogin />} />
        <Route path="/dashboard-training-overview" element={<DashboardTrainingOverview />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
