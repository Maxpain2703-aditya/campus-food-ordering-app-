import React from 'react';
import { BottomNav } from './components/BottomNav';
import { StudentHeader } from './components/StudentHeader';
import { NexoraProvider, useNexora } from './context/NexoraContext';
import { CampusNetworkMapView } from './views/CampusNetworkMapView';
import { CanteenDashboardView } from './views/CanteenDashboardView';
import { FacilitiesDashboardView } from './views/FacilitiesDashboardView';
import { FoodOrderingView } from './views/FoodOrderingView';
import { HomeDashboardView } from './views/HomeDashboardView';
import { ProfileView } from './views/ProfileView';
import { QrPickupView } from './views/QrPickupView';
import { RushModeView } from './views/RushModeView';
import { WaterLocatorView } from './views/WaterLocatorView';

const NexoraShell: React.FC = () => {
  const { appMode, studentTab, subView, opsView, toast } = useNexora();

  const renderStudentContent = () => {
    if (subView === 'rush-mode') return <RushModeView />;
    if (subView === 'qr-pickup') return <QrPickupView />;

    switch (studentTab) {
      case 'home':
        return <HomeDashboardView />;
      case 'food':
        return <FoodOrderingView />;
      case 'map':
        return <CampusNetworkMapView />;
      case 'water':
        return <WaterLocatorView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <HomeDashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background font-body">
      {appMode === 'ops' ? (
        opsView === 'canteen' ? (
          <CanteenDashboardView />
        ) : (
          <FacilitiesDashboardView />
        )
      ) : (
        <div className="w-full max-w-[430px] md:max-w-7xl mx-auto min-h-screen bg-surface relative overflow-x-hidden md:border-x md:border-outline-variant/40">
          {subView === 'none' && <StudentHeader />}
          <main>{renderStudentContent()}</main>
          <BottomNav />
        </div>
      )}

      {/* Subtle Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-4 right-4 z-50 px-4 py-2.5 rounded-xl bg-surface-container-high border border-outline-variant shadow-2xl flex items-center gap-2.5 max-w-xs"
        >
          <span
            className={`w-2 h-2 rounded-full flex-shrink-0 ${
              toast.tone === 'aqua'
                ? 'bg-secondary-container'
                : toast.tone === 'success'
                ? 'bg-success'
                : toast.tone === 'error'
                ? 'bg-error'
                : 'bg-primary-container'
            }`}
          />
          <span className="text-[12px] font-semibold text-on-surface">{toast.message}</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <NexoraProvider>
      <NexoraShell />
    </NexoraProvider>
  );
}
