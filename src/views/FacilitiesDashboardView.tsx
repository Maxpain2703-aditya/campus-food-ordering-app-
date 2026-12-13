import React, { useState } from 'react';
import { useNexora } from '../context/NexoraContext';
import { OpsSidebar } from '../components/OpsSidebar';

export const FacilitiesDashboardView: React.FC = () => {
  const {
    dispenserRows,
    toggleDispenserStatus,
    waterReports,
    assignTechToReport,
    resolveWaterReport,
    maintenanceLogs,
    dispatchTechnician,
  } = useNexora();

  const [section, setSection] = useState<'grid' | 'reports' | 'maintenance'>('grid');
  const [dispatchOpen, setDispatchOpen] = useState(false);
  const [dispatchLocation, setDispatchLocation] = useState('DN-20 • Floor 3');
  const [dispatchTech, setDispatchTech] = useState('R. Das');
  const [dispatchNote, setDispatchNote] = useState('Replace RO pre-filter cartridge');

  const offlineCount = dispenserRows.filter((d) => d.status === 'Maintenance').length;
  const operationalTotal = 15 - offlineCount;
  const uptimePercent = ((operationalTotal / 15) * 100).toFixed(1);
  const openReports = waterReports.filter((r) => r.status !== 'Resolved');

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatchTechnician(dispatchLocation, dispatchNote, dispatchTech);
    setDispatchOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface">
      <OpsSidebar facilitiesSection={section} onSelectFacilitiesSection={setSection} />

      <main className="flex-1 p-5 md:p-6 flex flex-col gap-6 overflow-x-hidden">
        {/* Top Bar */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[13px] font-semibold text-secondary">
              Techno India University • Hydration &amp; Maintenance
            </p>
            <h1 className="font-headline text-[28px] md:text-[32px] font-bold text-on-surface">
              Facilities &amp; Water Grid
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="px-4 py-2 rounded-full bg-surface-container border border-outline-variant text-[13px] font-semibold text-success tabular-nums">
              {uptimePercent}% Uptime
            </span>
            <button
              type="button"
              onClick={() => setDispatchOpen(true)}
              className="px-4 py-2 rounded-full bg-secondary-container text-on-secondary-container font-label text-[13px] font-semibold hover:brightness-110 whitespace-nowrap"
            >
              Dispatch Technician
            </button>
          </div>
        </header>

        {/* KPI Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl bg-surface-container border border-outline-variant p-4">
            <span className="text-[11px] font-semibold text-on-surface-variant">
              Operational Dispensers
            </span>
            <p className="font-headline text-[36px] md:text-[40px] leading-tight font-bold text-secondary tabular-nums mt-1">
              {operationalTotal}/15
            </p>
            <span className="text-[11px] font-semibold text-success">
              Across 4 active buildings
            </span>
          </div>

          <div className="rounded-xl bg-surface-container border border-outline-variant p-4">
            <span className="text-[11px] font-semibold text-on-surface-variant">
              Offline / Maintenance
            </span>
            <p className="font-headline text-[36px] md:text-[40px] leading-tight font-bold text-error tabular-nums mt-1">
              {offlineCount}
            </p>
            <span className="text-[11px] font-semibold text-on-surface-variant">
              {offlineCount > 0 ? 'DN-20 Floor 3 (Filter)' : 'All units nominal'}
            </span>
          </div>

          <div className="rounded-xl bg-surface-container border border-outline-variant p-4">
            <span className="text-[11px] font-semibold text-on-surface-variant">
              Open Student Reports
            </span>
            <p className="font-headline text-[36px] md:text-[40px] leading-tight font-bold text-warning tabular-nums mt-1">
              {openReports.length}
            </p>
            <span className="text-[11px] font-semibold text-on-surface-variant">
              2 low pressure • 1 warm
            </span>
          </div>

          <div className="rounded-xl bg-surface-container border border-outline-variant p-4">
            <span className="text-[11px] font-semibold text-on-surface-variant">
              Avg Resolution Time
            </span>
            <p className="font-headline text-[36px] md:text-[40px] leading-tight font-bold text-on-surface tabular-nums mt-1">
              22m
            </p>
            <span className="text-[11px] font-semibold text-success">Within 30m SLA</span>
          </div>
        </section>

        {/* 12-Col Main Grid */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* Building-Wise Dispenser Status or Maintenance Log */}
          <div className="xl:col-span-8 rounded-xl bg-surface-container border border-outline-variant p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-[22px] font-bold text-on-surface">
                {section === 'maintenance'
                  ? 'Technician Maintenance Log'
                  : 'Building-Wise Water Locations'}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSection('grid')}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                    section !== 'maintenance'
                      ? 'bg-secondary-container text-on-secondary-container'
                      : 'bg-surface-container-high text-on-surface-variant'
                  }`}
                >
                  Live Telemetry
                </button>
                <button
                  type="button"
                  onClick={() => setSection('maintenance')}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                    section === 'maintenance'
                      ? 'bg-secondary-container text-on-secondary-container'
                      : 'bg-surface-container-high text-on-surface-variant'
                  }`}
                >
                  Maintenance Log
                </button>
              </div>
            </div>

            {section === 'maintenance' ? (
              <div className="flex flex-col gap-3">
                {maintenanceLogs.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-lg bg-surface-container-low border border-outline-variant p-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-title text-[14px] font-semibold text-on-surface">
                        {log.location}
                      </p>
                      <p className="text-[13px] text-on-surface-variant">{log.action}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className="text-[12px] font-semibold text-secondary block">
                        Tech: {log.technician}
                      </span>
                      <span className="font-mono text-[11px] text-on-surface-variant tabular-nums">
                        {log.timestamp}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-outline-variant text-[11px] font-semibold text-on-surface-variant">
                      <th className="pb-3 font-label">Building &amp; Floor</th>
                      <th className="pb-3 font-label">Landmark</th>
                      <th className="pb-3 font-label">Temp</th>
                      <th className="pb-3 font-label">Filter</th>
                      <th className="pb-3 font-label text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant text-[13px]">
                    {dispenserRows.map((row) => (
                      <tr key={row.id} className="hover:bg-surface-container-low/50">
                        <td className="py-4 pr-3 font-title font-semibold text-on-surface whitespace-nowrap">
                          {row.building}
                        </td>
                        <td className="py-4 pr-3 text-on-surface-variant">{row.landmark}</td>
                        <td
                          className={`py-4 pr-3 whitespace-nowrap ${
                            row.status === 'Operational'
                              ? 'text-secondary'
                              : 'text-on-surface-variant'
                          }`}
                        >
                          {row.temp}
                        </td>
                        <td
                          className={`py-4 pr-3 tabular-nums ${
                            row.filterHealth < 30 ? 'text-error' : 'text-on-surface'
                          }`}
                        >
                          {row.filterHealth}%
                        </td>
                        <td className="py-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => toggleDispenserStatus(row.id)}
                            title="Toggle unit operational status"
                            className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-transform active:scale-95 ${
                              row.status === 'Operational'
                                ? 'bg-surface-container-high text-success'
                                : 'bg-error-container text-on-error-container'
                            }`}
                          >
                            {row.status}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Student Reports & Issue Resolution Tracking */}
          <div className="xl:col-span-4 rounded-xl bg-surface-container border border-outline-variant p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-[18px] font-semibold text-on-surface">
                Student Reports
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-warning text-[11px] font-semibold tabular-nums">
                {openReports.length} Open
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {waterReports.map((rep) => (
                <div
                  key={rep.id}
                  className="rounded-lg bg-surface-container-low border border-outline-variant p-3 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-title text-[13px] font-semibold text-on-surface">
                      {rep.location}
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${
                        rep.status === 'In Progress'
                          ? 'text-error'
                          : rep.status === 'Resolved'
                          ? 'text-success'
                          : 'text-warning'
                      }`}
                    >
                      {rep.status}
                    </span>
                  </div>
                  <p className="text-[13px] text-on-surface-variant">{rep.description}</p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] font-semibold text-on-surface-variant">
                      {rep.assignedTech ? `Tech: ${rep.assignedTech}` : rep.reportedAt}
                    </span>
                    {rep.status === 'In Progress' ? (
                      <button
                        type="button"
                        onClick={() => resolveWaterReport(rep.id)}
                        className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-label font-semibold hover:brightness-110"
                      >
                        Mark Resolved
                      </button>
                    ) : rep.status === 'Queued' ? (
                      <button
                        type="button"
                        onClick={() => assignTechToReport(rep.id)}
                        className="px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant text-[11px] font-semibold text-on-surface hover:bg-surface-container-highest"
                      >
                        Assign Tech
                      </button>
                    ) : (
                      <span className="text-[11px] font-semibold text-success">Verified</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Dispatch Technician Modal */}
      {dispatchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Dispatch water technician"
          className="fixed inset-0 z-50 bg-scrim/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleDispatchSubmit}
            className="w-full max-w-md rounded-2xl bg-surface-container border border-outline-variant p-5 flex flex-col gap-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold text-secondary">Facilities Command</p>
                <h2 className="font-headline text-[20px] font-bold text-on-surface">
                  Dispatch Technician
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDispatchOpen(false)}
                aria-label="Close dispatch dialog"
                className="w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center text-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="disp-loc" className="text-[12px] font-semibold text-on-surface-variant">
                Target Dispenser
              </label>
              <select
                id="disp-loc"
                value={dispatchLocation}
                onChange={(e) => setDispatchLocation(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3 py-2.5 text-[13px] text-on-surface focus:border-secondary focus:outline-none"
              >
                {dispenserRows.map((d) => (
                  <option key={d.id} value={d.building}>
                    {d.building} ({d.landmark})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="disp-tech" className="text-[12px] font-semibold text-on-surface-variant">
                Technician
              </label>
              <select
                id="disp-tech"
                value={dispatchTech}
                onChange={(e) => setDispatchTech(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3 py-2.5 text-[13px] text-on-surface focus:border-secondary focus:outline-none"
              >
                <option value="R. Das">R. Das (Filter &amp; RO Specialist)</option>
                <option value="S. Roy">S. Roy (Chiller &amp; HVAC)</option>
                <option value="A. Mondal">A. Mondal (Sensor &amp; Flow)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="disp-note" className="text-[12px] font-semibold text-on-surface-variant">
                Work Order Note
              </label>
              <input
                id="disp-note"
                type="text"
                value={dispatchNote}
                onChange={(e) => setDispatchNote(e.target.value)}
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant px-3 py-2.5 text-[13px] text-on-surface focus:border-secondary focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-secondary-container text-on-secondary-container font-label text-[13px] font-semibold hover:brightness-110"
            >
              Confirm Dispatch
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
