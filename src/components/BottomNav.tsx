import React from 'react';
import { useNexora } from '../context/NexoraContext';
import { StudentTab } from '../types/nexora';

export const BottomNav: React.FC = () => {
  const { studentTab, subView, navigateStudent } = useNexora();

  if (subView !== 'none') return null;

  const tabs: { id: StudentTab; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'food', label: 'Food', icon: 'restaurant' },
    { id: 'map', label: 'Map', icon: 'hub' },
    { id: 'water', label: 'Water', icon: 'water_drop' },
    { id: 'profile', label: 'Profile', icon: 'person' },
  ];

  return (
    <nav
      aria-label="Primary mobile navigation"
      className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[358px] z-40 rounded-full bg-surface-container/90 backdrop-blur-xl border border-outline-variant px-2 py-2 flex items-center justify-between shadow-2xl"
    >
      {tabs.map((tab) => {
        const active = studentTab === tab.id;
        const activePillClass =
          tab.id === 'water'
            ? 'bg-secondary-container text-on-secondary-container'
            : 'bg-primary-container text-on-primary-container';

        if (active) {
          return (
            <button
              key={tab.id}
              type="button"
              aria-current="page"
              onClick={() => navigateStudent(tab.id, 'none')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-label whitespace-nowrap shrink-0 transition-colors ${activePillClass}`}
            >
              <span
                className="material-symbols-outlined material-symbols-filled text-[15px]"
                aria-hidden="true"
              >
                {tab.icon}
              </span>
              <span className="text-[11px] font-semibold">{tab.label}</span>
            </button>
          );
        }

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => navigateStudent(tab.id, 'none')}
            className="inline-flex flex-col items-center justify-center px-3 py-1.5 min-h-[44px] rounded-full text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
              {tab.icon}
            </span>
            <span className="text-[11px] font-semibold">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
