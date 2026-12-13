import React from 'react';
import { useNexora } from '../context/NexoraContext';
import { CAMPUS_NODES } from '../data/campusData';

export const CampusNetworkMapView: React.FC = () => {
  const {
    selectedBuildingNode,
    setSelectedBuildingNode,
    navigateStudent,
    setSelectedWaterBuilding,
    showToast,
  } = useNexora();

  const selectedNode =
    CAMPUS_NODES.find((n) => n.id === selectedBuildingNode) ?? CAMPUS_NODES[0];

  const handleOpenWaterForNode = (nodeId: string) => {
    if (nodeId === 'em-4' || nodeId === 'main-campus' || nodeId === 'dn-20') {
      setSelectedWaterBuilding(nodeId);
    } else {
      setSelectedWaterBuilding('main-campus');
    }
    navigateStudent('water', 'none');
  };

  return (
    <div className="px-5 md:px-8 pt-1 pb-28 md:pb-12 flex flex-col gap-7 relative">
      {/* Subtle Dual Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-10 w-52 h-52 rounded-full opacity-15"
        style={{ background: 'radial-gradient(circle, #FF7A2F 0%, transparent 70%)' }}
      />

      <section className="flex flex-col gap-1.5 pt-1 relative z-10">
        <p className="text-[13px] font-semibold text-primary tracking-wide">
          Techno India University
        </p>
        <h1 className="font-headline text-[30px] leading-[34px] md:text-[34px] font-bold text-on-surface tracking-tight">
          Campus Neural Map
        </h1>
        <p className="text-[13px] text-on-surface-variant">
          6 interconnected TIU locations • Live walk &amp; service telemetry
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start relative z-10">
        {/* Orbital Mind-Map Visualization */}
        <section className="lg:col-span-6 rounded-xl bg-surface-container-lowest border border-outline-variant p-3 md:p-5 relative overflow-hidden shadow-[0_24px_48px_-14px_rgba(0,0,0,0.8)]">
          <svg
            viewBox="0 0 340 280"
            className="w-full h-68 md:h-80"
            role="img"
            aria-label="Techno India University campus network graph"
          >
            {/* Orbital Rings */}
            <circle
              cx="170"
              cy="130"
              r="64"
              fill="none"
              stroke="#2B2933"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            <circle cx="170" cy="130" r="112" fill="none" stroke="#211E28" strokeWidth="1" />

            {/* Connection Edges */}
            <line x1="170" y1="130" x2="72" y2="56" stroke="#38BDF8" strokeWidth="2" opacity="0.85" />
            <line x1="170" y1="130" x2="268" y2="56" stroke="#FF7A2F" strokeWidth="2" opacity="0.85" />
            <line x1="170" y1="130" x2="275" y2="170" stroke="#38BDF8" strokeWidth="2" opacity="0.7" />
            <line
              x1="170"
              y1="130"
              x2="70"
              y2="228"
              stroke="#79758B"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <line
              x1="170"
              y1="130"
              x2="258"
              y2="232"
              stroke="#79758B"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Edge Labels */}
            <text x="112" y="84" fill="#7BD0FF" fontSize="9" fontFamily="Red Hat Mono">
              4m walk
            </text>
            <text x="210" y="84" fill="#FFB693" fontSize="9" fontFamily="Red Hat Mono">
              6m walk
            </text>
            <text x="216" y="160" fill="#7BD0FF" fontSize="9" fontFamily="Red Hat Mono">
              9m walk
            </text>

            {/* Interactive Nodes */}
            {CAMPUS_NODES.map((node) => {
              const isSelected = node.id === selectedBuildingNode;
              const isHub = node.id === 'main-campus';
              const isFuture = node.status === 'future';
              const strokeColor =
                node.nodeType === 'hub' || node.nodeType === 'food'
                  ? '#FF7A2F'
                  : node.nodeType === 'hydration'
                  ? '#38BDF8'
                  : '#79758B';
              const radius = isHub ? 34 : isFuture ? 22 : 24;

              return (
                <g
                  key={node.id}
                  onClick={() => setSelectedBuildingNode(node.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${node.name}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedBuildingNode(node.id);
                    }
                  }}
                >
                  {(isSelected || isHub || node.id === 'em-4' || node.id === 'dn-20') &&
                    !isFuture && (
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={radius + (isSelected ? 10 : 6)}
                        fill={strokeColor}
                        opacity={isSelected ? 0.24 : 0.1}
                      />
                    )}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={radius}
                    fill={isFuture ? '#1C1A24' : '#211E28'}
                    stroke={strokeColor}
                    strokeWidth={isSelected ? 3 : isHub ? 2.5 : 1.75}
                    strokeDasharray={isFuture ? '3 3' : undefined}
                  />
                  {node.subtitle ? (
                    <>
                      <text
                        x={node.cx}
                        y={node.cy - 3}
                        fill={isFuture ? '#A8A4BA' : '#F2EEF8'}
                        fontSize={isHub ? 11 : 8.5}
                        fontWeight="700"
                        textAnchor="middle"
                        fontFamily="Space Grotesk"
                      >
                        {node.shortName}
                      </text>
                      <text
                        x={node.cx}
                        y={node.cy + 10}
                        fill={isHub ? '#FFB693' : isFuture ? '#79758B' : '#A8A4BA'}
                        fontSize={isHub ? 9 : 7.5}
                        textAnchor="middle"
                        fontFamily="Plus Jakarta Sans"
                      >
                        {node.subtitle}
                      </text>
                    </>
                  ) : (
                    <text
                      x={node.cx}
                      y={node.cy + 3}
                      fill="#F2EEF8"
                      fontSize="10"
                      fontWeight="700"
                      textAnchor="middle"
                      fontFamily="Space Grotesk"
                    >
                      {node.shortName}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Floating Legend Strip */}
          <div className="mt-2 pt-2 border-t border-outline-variant flex items-center justify-between text-[11px] font-semibold px-2">
            <span className="inline-flex items-center gap-1.5 text-primary">
              <span className="w-2 h-2 rounded-full bg-primary-container" />
              Active Food Hub
            </span>
            <span className="inline-flex items-center gap-1.5 text-secondary">
              <span className="w-2 h-2 rounded-full bg-secondary-container" />
              Hydration Route
            </span>
            <span className="inline-flex items-center gap-1.5 text-on-surface-variant">
              <span className="w-2 h-2 rounded-full bg-outline" />
              Future
            </span>
          </div>

          {/* Selected Node Action Bar */}
          <div className="mt-3 rounded-lg bg-surface-container border border-outline-variant p-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-title text-[14px] font-semibold text-on-surface">
                {selectedNode.name}
              </p>
              <p className="text-[12px] text-on-surface-variant">
                {selectedNode.servicesSummary}
              </p>
            </div>
            {selectedNode.status === 'active' ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigateStudent('food', 'none')}
                  className="px-3 py-1.5 rounded-full bg-primary-container text-on-primary-container text-[11px] font-semibold whitespace-nowrap"
                >
                  Order Food
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenWaterForNode(selectedNode.id)}
                  className="px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-semibold whitespace-nowrap"
                >
                  Water Map
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => showToast(`${selectedNode.name} launches next term`, 'aqua')}
                className="px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant text-[11px] font-semibold"
              >
                Expansion Planned
              </button>
            )}
          </div>
        </section>

        {/* Campus Nodes Directory */}
        <section className="lg:col-span-6 flex flex-col gap-3">
          <h2 className="font-headline text-[18px] font-semibold text-on-surface">
            TIU Campus Nodes
          </h2>

          <div className="grid grid-cols-1 gap-2">
            {CAMPUS_NODES.map((node) => {
              const isSelected = node.id === selectedBuildingNode;
              const isFuture = node.status === 'future';
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedBuildingNode(node.id)}
                  className={`w-full text-left rounded-xl p-4 flex items-center justify-between transition-all ${
                    isFuture
                      ? 'bg-surface-container-low border border-outline-variant hover:border-outline'
                      : isSelected
                      ? 'bg-surface-container border border-primary/50 shadow-lg'
                      : 'bg-surface-container border border-outline-variant hover:border-outline'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h3
                        className={`font-title text-[15px] font-semibold ${
                          isFuture ? 'text-on-surface-variant' : 'text-on-surface'
                        }`}
                      >
                        {node.name}
                      </h3>
                      {node.id === 'main-campus' && (
                        <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-success text-[11px] font-semibold">
                          You are here
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] text-on-surface-variant mt-0.5">
                      {node.servicesSummary}
                    </p>
                  </div>

                  {node.id === 'main-campus' ? (
                    <span className="material-symbols-outlined text-primary" aria-hidden="true">
                      my_location
                    </span>
                  ) : isFuture ? (
                    <span className="px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant text-[11px] font-semibold">
                      Future
                    </span>
                  ) : (
                    <span
                      className={`text-[13px] font-semibold tabular-nums ${
                        node.nodeType === 'hydration' && node.id === 'godrej-genesis'
                          ? 'text-secondary'
                          : 'text-primary'
                      }`}
                    >
                      {node.walkMinutes}m walk
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
