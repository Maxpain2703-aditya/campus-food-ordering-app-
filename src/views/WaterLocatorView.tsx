import React, { useState } from 'react';
import { useNexora } from '../context/NexoraContext';
import { WATER_BUILDINGS } from '../data/campusData';

export const WaterLocatorView: React.FC = () => {
  const {
    selectedWaterBuilding,
    setSelectedWaterBuilding,
    selectedWaterFloor,
    setSelectedWaterFloor,
    submitWaterReport,
  } = useNexora();

  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [issueText, setIssueText] = useState('Low water flow or warm temperature');
  const [issueLocation, setIssueLocation] = useState('');

  const building =
    WATER_BUILDINGS.find((b) => b.id === selectedWaterBuilding) ?? WATER_BUILDINGS[0];
  const floorData = building.floors[selectedWaterFloor] ?? building.floors[building.defaultFloor];

  const handleBuildingChange = (buildingId: string) => {
    const next = WATER_BUILDINGS.find((b) => b.id === buildingId);
    setSelectedWaterBuilding(buildingId);
    if (next) {
      setSelectedWaterFloor(next.defaultFloor);
    }
  };

  const handleOpenReport = () => {
    setIssueLocation(floorData.dispenserTitle);
    setReportModalOpen(true);
  };

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!issueText.trim()) return;
    submitWaterReport(issueLocation || floorData.dispenserTitle, issueText.trim());
    setReportModalOpen(false);
    setIssueText('Low water flow or warm temperature');
  };

  const floorsOrder: ('G' | '1' | '2' | '3')[] = ['G', '1', '2', '3'];

  return (
    <div className="px-5 md:px-8 pt-1 pb-28 md:pb-12 flex flex-col gap-7 relative">
      {/* Subtle Aqua Ambient Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 w-56 h-56 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #38BDF8 0%, transparent 70%)' }}
      />

      {/* Aqua Editorial Header */}
      <section className="flex flex-col gap-2 relative z-10 pt-1">
        <p className="text-[13px] font-semibold text-secondary tracking-wide">
          TIU Hydration Grid
        </p>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <h1 className="font-headline text-[30px] leading-[34px] md:text-[34px] font-bold text-on-surface tracking-tight">
            Water Dispenser Locator
          </h1>
          <div className="flex items-center gap-2 overflow-x-auto pt-1 md:pt-0">
            {WATER_BUILDINGS.map((b) => {
              const active = b.id === building.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleBuildingChange(b.id)}
                  className={`px-4 py-2 min-h-[40px] rounded-full font-label text-[11px] font-semibold whitespace-nowrap shrink-0 transition-all ${
                    active
                      ? 'bg-secondary-container text-on-secondary-container shadow-[0_6px_18px_-4px_rgba(56,189,248,0.45)]'
                      : 'bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-highest'
                  }`}
                >
                  {b.shortName}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start relative z-10">
        {/* Left Column: Nearest Dispenser Hero Card + Alternate Nearby */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <section className="rounded-xl bg-surface-container/90 backdrop-blur-xl border border-secondary/40 p-5 flex flex-col gap-3 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.75)]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-secondary-container/15 border border-secondary/40 flex items-center justify-center text-secondary flex-shrink-0">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    water_drop
                  </span>
                </div>
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${
                      floorData.tempStatus === 'Operational' ? 'text-success' : 'text-error'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        floorData.tempStatus === 'Operational' ? 'bg-success' : 'bg-error'
                      }`}
                    />
                    {floorData.tempStatus} • {floorData.tempLabel}
                  </span>
                  <h2 className="font-headline text-[18px] font-semibold text-on-surface mt-0.5">
                    {floorData.dispenserTitle}
                  </h2>
                </div>
              </div>
              <span className="px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-headline text-[13px] font-semibold tabular-nums whitespace-nowrap flex-shrink-0 shadow-[0_6px_16px_-4px_rgba(56,189,248,0.5)]">
                {floorData.walkMinutes}m walk
              </span>
            </div>

            <div className="rounded-lg bg-surface-container-lowest/80 border border-outline-variant p-3 flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary flex-shrink-0" aria-hidden="true">
                directions
              </span>
              <p className="text-[13px] text-on-surface">{floorData.directions}</p>
            </div>
          </section>

          {/* Alternate Nearby Dispenser & Report Issue */}
          <section className="flex flex-col gap-3">
            <h2 className="font-headline text-[18px] font-semibold text-on-surface">
              Alternate Nearby
            </h2>
            <div className="rounded-xl bg-surface-container border border-outline-variant p-4 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-title text-[15px] font-semibold text-on-surface">
                  {building.alternateTitle}
                </h3>
                <p className="text-[13px] text-on-surface-variant">{building.alternateMeta}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                  building.alternateStatus === 'Maintenance'
                    ? 'bg-error-container text-on-error-container'
                    : 'bg-surface-container-high text-success'
                }`}
              >
                {building.alternateStatus}
              </span>
            </div>

            <button
              type="button"
              onClick={handleOpenReport}
              className="w-full py-3.5 min-h-[48px] rounded-full bg-surface-container-high border border-outline-variant text-on-surface font-label text-[13px] font-semibold flex items-center justify-center gap-2 hover:bg-surface-container-highest transition-colors"
            >
              <span className="material-symbols-outlined text-[16px] text-error" aria-hidden="true">
                report_problem
              </span>
              <span>Report Dispenser Issue</span>
            </button>
          </section>
        </div>

        {/* Right Column: Interactive Building Floor Map */}
        <section className="lg:col-span-7 rounded-xl bg-surface-container border border-outline-variant p-4 md:p-5 flex flex-col gap-3 shadow-[0_20px_40px_-14px_rgba(0,0,0,0.7)]">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-headline text-[18px] font-semibold text-on-surface">
                Floor {floorData.floor === 'G' ? 'Ground' : floorData.floor} Blueprint
              </h2>
              <p className="text-[11px] font-semibold text-on-surface-variant">
                {building.shortName} • {floorData.routeMeters}m guided route • Filter {floorData.filterHealth}%
              </p>
            </div>
            <div className="flex items-center gap-1 bg-surface-container-lowest p-1 rounded-full border border-outline-variant">
              {floorsOrder.map((fl) => {
                const active = fl === floorData.floor;
                return (
                  <button
                    key={fl}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedWaterFloor(fl)}
                    className={`px-2.5 py-1 min-w-[32px] min-h-[32px] rounded-full text-[11px] font-semibold transition-colors ${
                      active
                        ? 'bg-secondary-container text-on-secondary-container'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {fl}
                  </button>
                );
              })}
            </div>
          </div>

          {/* SVG Floor Map */}
          <div className="rounded-lg bg-surface-container-lowest border border-outline-variant p-3">
            <svg
              viewBox="0 0 320 175"
              className="w-full h-44 md:h-64"
              role="img"
              aria-label={`${building.shortName} Floor ${floorData.floor} water dispenser route map`}
            >
              <line x1="0" y1="86" x2="320" y2="86" stroke="#211E28" strokeWidth="1" />
              <line x1="160" y1="0" x2="160" y2="175" stroke="#211E28" strokeWidth="1" />

              {floorData.rooms.map((room, idx) => (
                <g key={idx}>
                  <rect
                    x={room.x}
                    y={room.y}
                    width={room.width}
                    height={room.height}
                    rx="10"
                    fill="#1C1A24"
                    stroke={room.highlight ? '#38BDF8' : '#322F3D'}
                    strokeWidth="1.5"
                    strokeOpacity={room.highlight ? 0.5 : 1}
                  />
                  <text
                    x={room.x + room.width / 2}
                    y={room.y + room.height / 2 + 4}
                    fill={room.highlight ? '#F2EEF8' : '#A8A4BA'}
                    fontSize="10"
                    fontWeight={room.highlight ? '600' : '400'}
                    textAnchor="middle"
                    fontFamily="Plus Jakarta Sans"
                  >
                    {room.label}
                  </text>
                </g>
              ))}

              {/* Glowing Route Line */}
              <path
                d={floorData.routePath}
                fill="none"
                stroke="#38BDF8"
                strokeWidth="3.5"
                strokeDasharray="6 4"
                strokeLinecap="round"
              />

              {/* Current Location Marker */}
              <circle cx={floorData.youPos.x} cy={floorData.youPos.y} r="7" fill="#FF7A2F" />
              <circle
                cx={floorData.youPos.x}
                cy={floorData.youPos.y}
                r="13"
                fill="none"
                stroke="#FF7A2F"
                strokeWidth="1.5"
                opacity="0.5"
              />
              <text
                x={floorData.youPos.x}
                y={floorData.youPos.y - 16}
                fill="#F2EEF8"
                fontSize="9"
                fontWeight="600"
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans"
              >
                You
              </text>

              {/* Water Dispenser Pin */}
              <circle
                cx={floorData.dispenserPos.x}
                cy={floorData.dispenserPos.y}
                r="14"
                fill={floorData.tempStatus === 'Maintenance' ? '#FFB4AB' : '#38BDF8'}
                opacity="0.2"
              />
              <circle
                cx={floorData.dispenserPos.x}
                cy={floorData.dispenserPos.y}
                r="9"
                fill={floorData.tempStatus === 'Maintenance' ? '#FFB4AB' : '#38BDF8'}
              />
              <text
                x={floorData.dispenserPos.x}
                y={floorData.dispenserPos.y + 3.5}
                fill="#002333"
                fontSize="10"
                fontWeight="700"
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans"
              >
                W
              </text>
            </svg>
          </div>
        </section>
      </div>

      {/* Report Dispenser Issue Modal */}
      {reportModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Report water dispenser issue"
          className="fixed inset-0 z-50 bg-scrim/70 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4"
        >
          <form
            onSubmit={handleSubmitReport}
            className="w-full max-w-md rounded-t-3xl md:rounded-2xl bg-surface-container border border-outline-variant p-5 flex flex-col gap-4 shadow-2xl"
          >
            <div className="w-10 h-1.5 bg-outline rounded-full mx-auto md:hidden" />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold text-secondary">TIU Hydration Grid</p>
                <h2 className="font-headline text-[20px] font-bold text-on-surface">
                  Report Dispenser Issue
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setReportModalOpen(false)}
                aria-label="Close report dialog"
                className="w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center text-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="report-loc" className="text-[12px] font-semibold text-on-surface-variant">
                Dispenser Location
              </label>
              <input
                id="report-loc"
                type="text"
                value={issueLocation}
                onChange={(e) => setIssueLocation(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3 py-2.5 text-[13px] text-on-surface focus:border-secondary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="report-desc" className="text-[12px] font-semibold text-on-surface-variant">
                Issue Details
              </label>
              <div className="flex flex-wrap gap-1.5 mb-1">
                {['Low water flow', 'Not chilled / warm', 'Filter warning blinking'].map(
                  (preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setIssueText(preset)}
                      className="px-2.5 py-1 rounded-full bg-surface-container-high border border-outline-variant text-[11px] text-on-surface hover:border-secondary"
                    >
                      {preset}
                    </button>
                  )
                )}
              </div>
              <textarea
                id="report-desc"
                rows={3}
                value={issueText}
                onChange={(e) => setIssueText(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3 py-2.5 text-[13px] text-on-surface focus:border-secondary focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-secondary-container text-on-secondary-container font-label text-[13px] font-semibold hover:brightness-110"
            >
              Submit Report to Facilities Desk
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
