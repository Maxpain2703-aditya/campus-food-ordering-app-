import React from 'react';
import { useNexora } from '../context/NexoraContext';
import { IMAGES } from '../data/campusData';
import { ResilientImage } from '../components/ResilientImage';

export const ProfileView: React.FC = () => {
  const {
    orders,
    setActiveOrderId,
    navigateStudent,
    setAppMode,
    setOpsView,
    resetDemoState,
  } = useNexora();

  return (
    <div className="px-5 md:px-8 pt-2 pb-28 md:pb-12 flex flex-col gap-6 max-w-4xl mx-auto">
      {/* Student Profile Card */}
      <section className="rounded-xl bg-surface-container border border-outline-variant p-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <ResilientImage
            src={IMAGES.avatarAditya}
            alt="Aditya"
            fallbackIcon="person"
            className="w-16 h-16 rounded-full object-cover border-2 border-primary-container"
          />
          <div>
            <p className="text-[11px] font-semibold text-primary">TIU Smart Campus ID</p>
            <h1 className="font-headline text-[22px] font-bold text-on-surface">
              Aditya Mukherjee
            </h1>
            <p className="text-[13px] text-on-surface-variant">
              B.Tech CSE • Semester 5 • Main Campus
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant font-mono text-[12px] text-primary tabular-nums">
          TIU-2026-0418
        </span>
      </section>

      {/* Role Switcher to Operations Dashboards */}
      <section className="flex flex-col gap-3">
        <h2 className="font-headline text-[18px] font-semibold text-on-surface">
          NEXORA Operations Consoles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              setOpsView('canteen');
              setAppMode('ops');
            }}
            className="text-left rounded-xl bg-surface-container border border-primary/40 p-4 flex items-center justify-between hover:bg-surface-container-high transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-primary-container/15 border border-primary/40 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined" aria-hidden="true">
                  restaurant
                </span>
              </div>
              <div>
                <h3 className="font-title text-[15px] font-semibold text-on-surface">
                  Canteen Operations
                </h3>
                <p className="text-[12px] text-on-surface-variant">
                  Live orders, QR PIN validator &amp; menu stock
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-primary" aria-hidden="true">
              arrow_forward
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setOpsView('facilities');
              setAppMode('ops');
            }}
            className="text-left rounded-xl bg-surface-container border border-secondary/40 p-4 flex items-center justify-between hover:bg-surface-container-high transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-secondary-container/15 border border-secondary/40 flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined" aria-hidden="true">
                  water_drop
                </span>
              </div>
              <div>
                <h3 className="font-title text-[15px] font-semibold text-on-surface">
                  Facilities &amp; Water Grid
                </h3>
                <p className="text-[12px] text-on-surface-variant">
                  15 dispensers, student reports &amp; tech dispatch
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-secondary" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </section>

      {/* Active & Recent Orders */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-[18px] font-semibold text-on-surface">
            Your Campus Orders
          </h2>
          <button
            type="button"
            onClick={resetDemoState}
            className="text-[12px] font-semibold text-on-surface-variant hover:text-primary"
          >
            Reset demo data
          </button>
        </div>
        <div className="flex flex-col gap-2">
          {orders.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => {
                setActiveOrderId(o.id);
                navigateStudent('profile', 'qr-pickup');
              }}
              className="w-full text-left rounded-xl bg-surface-container border border-outline-variant p-4 flex items-center justify-between hover:border-primary/40 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[14px] font-semibold text-primary tabular-nums">
                    {o.id}
                  </span>
                  <span className="text-[12px] text-on-surface-variant">• {o.canteen}</span>
                </div>
                <p className="text-[13px] text-on-surface mt-0.5">
                  {o.items.map((i) => `${i.name} (${i.quantity})`).join(', ')}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-2.5 py-1 rounded-full bg-surface-container-high text-[11px] font-semibold ${
                    o.status === 'Ready' || o.status === 'Collected'
                      ? 'text-success'
                      : 'text-warning'
                  }`}
                >
                  {o.status}
                </span>
                <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">
                  chevron_right
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
