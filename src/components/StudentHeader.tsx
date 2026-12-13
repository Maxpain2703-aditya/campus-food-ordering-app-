import React, { useState } from 'react';
import { useNexora } from '../context/NexoraContext';
import { CAMPUS_NODES, IMAGES } from '../data/campusData';
import { ResilientImage } from './ResilientImage';

export const StudentHeader: React.FC = () => {
  const {
    studentTab,
    subView,
    navigateStudent,
    setAppMode,
    setOpsView,
    selectedBuildingNode,
    setSelectedBuildingNode,
    orders,
    activeOrderId,
    showToast,
  } = useNexora();

  const [locationMenuOpen, setLocationMenuOpen] = useState(false);

  const currentNode =
    CAMPUS_NODES.find((n) => n.id === selectedBuildingNode) ?? CAMPUS_NODES[0];
  const activeOrder = orders.find((o) => o.id === activeOrderId) ?? orders[0];

  const navItems: { label: string; tab: typeof studentTab; sub?: typeof subView }[] = [
    { label: 'Home', tab: 'home', sub: 'none' },
    { label: 'Food', tab: 'food', sub: 'none' },
    { label: 'Map', tab: 'map', sub: 'none' },
    { label: 'Water', tab: 'water', sub: 'none' },
    { label: 'Rush Mode', tab: 'home', sub: 'rush-mode' },
  ];

  const handleSelectBuilding = (id: string, name: string, status: 'active' | 'future') => {
    if (status === 'future') {
      showToast(`${name} opens next semester`, 'aqua');
      setLocationMenuOpen(false);
      return;
    }
    setSelectedBuildingNode(id);
    setLocationMenuOpen(false);
    showToast(`Location set to ${name}`, 'orange');
  };

  return (
    <>
      {/* Mobile Header (matches Stitch 390px shell) */}
      <header className="md:hidden px-5 pt-5 pb-4 flex items-center justify-between gap-3 relative z-30">
        <button
          type="button"
          onClick={() => navigateStudent('home', 'none')}
          className="flex items-center gap-2 text-left min-h-[44px]"
        >
          <ResilientImage
            src={IMAGES.logo}
            alt="NEXORA logo"
            fallbackIcon="hub"
            className="w-9 h-9 rounded-md object-cover border border-outline-variant"
          />
          <div>
            <span className="font-headline text-[17px] font-semibold tracking-tight text-on-surface block leading-none">
              NEXORA
            </span>
            <span className="text-[11px] font-semibold text-on-surface-variant">
              TIU Smart Campus
            </span>
          </div>
        </button>

        <div className="flex items-center gap-2 relative">
          <button
            type="button"
            onClick={() => setLocationMenuOpen((v) => !v)}
            className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[40px] rounded-full bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-highest transition-colors"
          >
            <span
              className={`material-symbols-outlined text-[15px] ${
                studentTab === 'water' ? 'text-secondary' : 'text-primary'
              }`}
              aria-hidden="true"
            >
              {studentTab === 'water' ? 'water_drop' : 'location_on'}
            </span>
            <span className="text-[11px] font-semibold whitespace-nowrap">
              {currentNode.name}
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigateStudent('profile', 'none')}
            aria-label="Open student profile"
            className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant hover:border-primary transition-colors flex-shrink-0"
          >
            <ResilientImage
              src={IMAGES.avatarAditya}
              alt="Aditya"
              fallbackIcon="person"
              className="w-full h-full object-cover"
            />
          </button>

          {locationMenuOpen && (
            <div className="absolute right-0 top-12 w-56 rounded-xl bg-surface-container border border-outline-variant p-2 shadow-2xl z-50">
              <p className="px-2.5 py-1 text-[11px] font-semibold text-on-surface-variant">
                Switch TIU Building
              </p>
              {CAMPUS_NODES.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelectBuilding(node.id, node.name, node.status)}
                  className={`w-full text-left px-2.5 py-2 rounded-lg text-[13px] flex items-center justify-between transition-colors ${
                    node.id === selectedBuildingNode
                      ? 'bg-primary-container text-on-primary-container font-semibold'
                      : 'text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  <span className="truncate">{node.name}</span>
                  <span className="text-[11px] opacity-75 ml-2">
                    {node.status === 'future'
                      ? 'Soon'
                      : node.walkMinutes
                      ? `${node.walkMinutes}m`
                      : 'Here'}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Desktop Header (Top Bar Contract: 3 zones separated by gap-8) */}
      <header className="hidden md:flex items-center justify-between gap-8 px-8 py-4 border-b border-outline-variant bg-surface/95 backdrop-blur-md sticky top-0 z-30">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => navigateStudent('home', 'none')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-left"
        >
          <ResilientImage
            src={IMAGES.logo}
            alt="NEXORA logo"
            fallbackIcon="hub"
            className="w-8 h-8 rounded-md object-cover border border-outline-variant"
          />
          <span className="font-headline text-[19px] font-bold tracking-tight text-on-surface whitespace-nowrap shrink-0">
            NEXORA
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav aria-label="Primary navigation" className="flex items-center gap-6">
          {navItems.map((item) => {
            const isActive =
              item.sub === 'rush-mode'
                ? subView === 'rush-mode'
                : subView === 'none' && studentTab === item.tab;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => navigateStudent(item.tab, item.sub ?? 'none')}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'text-primary border-primary-container'
                    : 'text-on-surface-variant border-transparent hover:text-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => navigateStudent('profile', 'none')}
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              subView === 'none' && studentTab === 'profile'
                ? 'text-primary border-primary-container'
                : 'text-on-surface-variant border-transparent hover:text-on-surface'
            }`}
          >
            Profile
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          {activeOrder && subView !== 'qr-pickup' ? (
            <button
              type="button"
              onClick={() => navigateStudent(studentTab, 'qr-pickup')}
              className="px-4 py-2 rounded-lg bg-primary-container text-on-primary-container font-label text-xs font-semibold whitespace-nowrap shrink-0 hover:brightness-110 transition-all"
            >
              Pickup Pass {activeOrder.id}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setOpsView('canteen');
                setAppMode('ops');
              }}
              className="px-4 py-2 rounded-lg bg-surface-container-high border border-outline-variant text-on-surface font-label text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-surface-container-highest transition-colors"
            >
              Ops Console
            </button>
          )}
        </div>
      </header>
    </>
  );
};
