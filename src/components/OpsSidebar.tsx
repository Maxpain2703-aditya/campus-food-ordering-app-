import React from 'react';
import { useNexora } from '../context/NexoraContext';
import { IMAGES } from '../data/campusData';
import { ResilientImage } from './ResilientImage';

interface OpsSidebarProps {
  canteenSection?: 'live' | 'scheduled' | 'menu';
  onSelectCanteenSection?: (sec: 'live' | 'scheduled' | 'menu') => void;
  facilitiesSection?: 'grid' | 'reports' | 'maintenance';
  onSelectFacilitiesSection?: (sec: 'grid' | 'reports' | 'maintenance') => void;
}

export const OpsSidebar: React.FC<OpsSidebarProps> = ({
  canteenSection = 'live',
  onSelectCanteenSection,
  facilitiesSection = 'grid',
  onSelectFacilitiesSection,
}) => {
  const { opsView, setOpsView, navigateStudent, dispenserRows } = useNexora();

  const operationalCount = dispenserRows.filter((d) => d.status === 'Operational').length;

  return (
    <>
      {/* Desktop Persistent Left Admin Sidebar */}
      <aside className="hidden lg:flex w-64 min-h-screen bg-surface-container-lowest border-r border-outline-variant p-5 flex-col justify-between flex-shrink-0">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <ResilientImage
              src={IMAGES.logo}
              alt="NEXORA logo"
              fallbackIcon="hub"
              className="w-10 h-10 rounded-md object-cover border border-outline-variant"
            />
            <div>
              <span className="font-headline text-[17px] font-semibold text-on-surface block leading-none">
                NEXORA Ops
              </span>
              <span className="text-[11px] font-semibold text-on-surface-variant">
                TIU Smart Campus
              </span>
            </div>
          </div>

          <nav aria-label="Dashboard navigation" className="flex flex-col gap-1">
            <button
              type="button"
              aria-current={opsView === 'canteen' && canteenSection === 'live' ? 'page' : undefined}
              onClick={() => {
                setOpsView('canteen');
                onSelectCanteenSection?.('live');
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-label text-[13px] font-semibold text-left transition-colors ${
                opsView === 'canteen' && canteenSection === 'live'
                  ? 'bg-primary-container text-on-primary-container'
                  : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                restaurant
              </span>
              <span>Canteen Live</span>
            </button>

            <button
              type="button"
              aria-current={
                opsView === 'facilities' && facilitiesSection === 'grid' ? 'page' : undefined
              }
              onClick={() => {
                setOpsView('facilities');
                onSelectFacilitiesSection?.('grid');
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-label text-[13px] font-semibold text-left transition-colors ${
                opsView === 'facilities' && facilitiesSection === 'grid'
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                water_drop
              </span>
              <span>Facilities &amp; Water</span>
            </button>

            {opsView === 'canteen' ? (
              <>
                <button
                  type="button"
                  onClick={() => onSelectCanteenSection?.('scheduled')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg font-label text-[13px] font-semibold text-left transition-colors ${
                    canteenSection === 'scheduled'
                      ? 'bg-surface-container-high text-primary'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    schedule
                  </span>
                  <span>Scheduled Pickups</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectCanteenSection?.('menu')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg font-label text-[13px] font-semibold text-left transition-colors ${
                    canteenSection === 'menu'
                      ? 'bg-surface-container-high text-primary'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    inventory_2
                  </span>
                  <span>Menu Availability</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onSelectFacilitiesSection?.('reports')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg font-label text-[13px] font-semibold text-left transition-colors ${
                    facilitiesSection === 'reports'
                      ? 'bg-surface-container-high text-secondary'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    report_problem
                  </span>
                  <span>Student Reports</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectFacilitiesSection?.('maintenance')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg font-label text-[13px] font-semibold text-left transition-colors ${
                    facilitiesSection === 'maintenance'
                      ? 'bg-surface-container-high text-secondary'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    engineering
                  </span>
                  <span>Maintenance Log</span>
                </button>
              </>
            )}
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => navigateStudent('home', 'none')}
            className="w-full px-4 py-2.5 rounded-lg bg-surface-container-high border border-outline-variant text-[13px] font-semibold text-on-surface hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              smartphone
            </span>
            <span>Student App</span>
          </button>

          <div className="rounded-lg bg-surface-container-low border border-outline-variant p-3 flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center font-headline text-[13px] font-semibold ${
                opsView === 'canteen' ? 'text-primary' : 'text-secondary'
              }`}
            >
              {opsView === 'canteen' ? 'MC' : 'FM'}
            </div>
            <div>
              <span className="font-title text-[13px] font-semibold text-on-surface block">
                {opsView === 'canteen' ? 'Main Canteen' : 'Facilities Desk'}
              </span>
              <span
                className={`text-[11px] font-semibold ${
                  opsView === 'canteen' ? 'text-success' : 'text-secondary'
                }`}
              >
                {opsView === 'canteen'
                  ? 'Kitchen Online'
                  : `${11 + operationalCount} Dispensers Monitored`}
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile / Tablet Ops Header Bar */}
      <div className="lg:hidden px-5 py-3 bg-surface-container-lowest border-b border-outline-variant flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpsView('canteen')}
            className={`px-3 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap ${
              opsView === 'canteen'
                ? 'bg-primary-container text-on-primary-container'
                : 'bg-surface-container-high text-on-surface-variant'
            }`}
          >
            Canteen Live
          </button>
          <button
            type="button"
            onClick={() => setOpsView('facilities')}
            className={`px-3 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap ${
              opsView === 'facilities'
                ? 'bg-secondary-container text-on-secondary-container'
                : 'bg-surface-container-high text-on-surface-variant'
            }`}
          >
            Facilities &amp; Water
          </button>
        </div>
        <button
          type="button"
          onClick={() => navigateStudent('home', 'none')}
          className="px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-[12px] font-semibold text-on-surface whitespace-nowrap"
        >
          Student App
        </button>
      </div>
    </>
  );
};
