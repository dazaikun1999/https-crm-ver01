import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { TopAlertBanner } from './components/layout/TopAlertBanner';
import { TopAppBar } from './components/layout/TopAppBar';
import { Sidebar } from './components/layout/Sidebar';
import { LeadDetailView } from './components/views/LeadDetailView';
import { LeadsGridView } from './components/views/LeadsGridView';
import { ProjectWorkspaceView } from './components/views/ProjectWorkspaceView';
import { CreativeHeatmapView } from './components/views/CreativeHeatmapView';
import { SquadAnalyticsView } from './components/views/SquadAnalyticsView';
import { MediaBuyTreasuryView } from './components/views/MediaBuyTreasuryView';
import { ProfileGamificationView } from './components/views/ProfileGamificationView';
import { BrandGuidelinesView } from './components/views/BrandGuidelinesView';
import { AddLeadModal } from './components/modals/AddLeadModal';
import { AddTaskModal } from './components/modals/AddTaskModal';
import { ToastContainer } from './components/modals/ToastContainer';

const renderView = (view: string) => {
  switch (view) {
    case 'lead-detail':
      return <LeadDetailView />;
    case 'sales-leads':
      return <LeadsGridView />;
    case 'project-workspace':
    case 'retainer-workspace':
      return <ProjectWorkspaceView />;
    case 'creative-heatmap':
      return <CreativeHeatmapView />;
    case 'squad-analytics':
      return <SquadAnalyticsView />;
    case 'media-buy':
      return <MediaBuyTreasuryView />;
    case 'profile-gamification':
      return <ProfileGamificationView />;
    case 'brand-guideline':
    case 'brand-guidelines':
      return <BrandGuidelinesView />;
    default:
      return <LeadsGridView />;
  }
};

const MainContent: React.FC = () => {
  const { activeView } = useApp();

  return (
    <div className="h-screen overflow-hidden bg-[#F4F1EA] text-stone-900 flex flex-col font-sans selection:bg-[#EAF856] selection:text-black">
      {/* 1. Global Alert Banner */}
      <TopAlertBanner />

      {/* 2. Top Application Bar */}
      <TopAppBar />

      {/* 3. Main Workspace with Sidebar & Dynamic View */}
      <div className="flex-1 min-h-0 flex max-w-[1680px] w-full mx-auto overflow-hidden">
        {/* Left Navigation Sidebar - completely static */}
        <Sidebar />

        {/* Dynamic Center Stage Content Area */}
        <main 
          id="main-content-stage" 
          className="flex-1 min-w-0 relative overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{
                duration: 0.28,
                ease: [0.4, 0, 0.2, 1]
              }}
              className="absolute inset-0 overflow-y-auto p-4 sm:p-6 lg:p-8"
            >
              {renderView(activeView)}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* 4. Global Modals and Toast Containers */}
      <AddLeadModal />
      <AddTaskModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
