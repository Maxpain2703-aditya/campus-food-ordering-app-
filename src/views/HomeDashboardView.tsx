import React, { useEffect, useState } from 'react';
import { useNexora } from '../context/NexoraContext';
import { CAMPUS_NODES } from '../data/campusData';
import { ResilientImage } from '../components/ResilientImage';

export const HomeDashboardView: React.FC = () => {
  const {
    orders,
    activeOrderId,
    setActiveOrderId,
    menuItems,
    addToCart,
    navigateStudent,
    setSelectedWaterBuilding,
    setSelectedWaterFloor,
    setSelectedBuildingNode,
    setAppMode,
    setOpsView,
  } = useNexora();

  const [minutesLeft, setMinutesLeft] = useState(18);
  const [secondsPulse, setSecondsPulse] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsPulse((s) => {
        if (s >= 59) {
          setMinutesLeft((m) => (m > 1 ? m - 1 : 18));
          return 0;
        }
        return s + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const activeOrder =
    orders.find((o) => o.id === activeOrderId && o.status !== 'Collected') ??
    orders.find((o) => o.status !== 'Collected') ??
    orders[0];

  const featuredCombo = menuItems.find((m) => m.id === 'student-combo') ?? menuItems[0];
  const budgetItems = menuItems.filter((m) =>
    ['samosa', 'cold-coffee', 'egg-roll'].includes(m.id)
  );

  // Progress arc calculation for 18m out of 25m break window
  const circumference = 226.2;
  const fractionRemaining = Math.max(0.08, Math.min(1, minutesLeft / 25));
  const strokeDashoffset = circumference * (1 - fractionRemaining);

  const statusTone =
    activeOrder?.status === 'Ready'
      ? 'text-success'
      : activeOrder?.status === 'Collected'
      ? 'text-secondary'
      : 'text-warning';

  return (
    <div className="px-5 md:px-8 pt-1 pb-28 md:pb-12 relative">
      {/* Subtle Ambient Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 w-56 h-56 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #FF7A2F 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-96 -left-16 w-48 h-48 rounded-full opacity-15"
        style={{ background: 'radial-gradient(circle, #38BDF8 0%, transparent 70%)' }}
      />

      {/* Editorial Greeting */}
      <section className="flex flex-col md:flex-row md:items-end md:justify-between gap-2 pt-1 pb-6 relative z-10">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between md:justify-start md:gap-4">
            <p className="text-[13px] font-semibold text-primary tracking-wide">
              Tuesday • 10:42 AM
            </p>
            <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high/80 border border-outline-variant text-[11px] font-semibold text-on-surface-variant">
              Break Window
            </span>
          </div>
          <h1 className="font-headline text-[30px] leading-[34px] md:text-[36px] md:leading-[42px] font-bold text-on-surface text-balance tracking-tight">
            Good morning, Aditya
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setOpsView('canteen');
              setAppMode('ops');
            }}
            className="px-4 py-2 rounded-full bg-surface-container-high border border-outline-variant text-[13px] font-semibold text-on-surface hover:bg-surface-container-highest transition-colors whitespace-nowrap"
          >
            Switch to Kitchen &amp; Facilities Ops →
          </button>
        </div>
      </section>

      {/* Responsive Desktop 12-Col / Mobile Stack */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start relative z-10">
        {/* Left Column (7 cols on desktop): Next Class Hero + Active Order + Dual Cards */}
        <div className="lg:col-span-7 flex flex-col gap-7">
          {/* Hero Next Class & Circular Countdown + Rush Mode */}
          <section className="rounded-xl bg-surface-container/90 backdrop-blur-xl border border-outline-variant p-5 relative overflow-hidden shadow-[0_24px_48px_-14px_rgba(0,0,0,0.75)]">
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-2 flex-1">
                <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-surface-container-lowest/90 border border-outline-variant">
                  <span className="w-2 h-2 rounded-full bg-primary-container" />
                  <span className="text-[11px] font-semibold text-primary">
                    Next Class • 11:00 AM
                  </span>
                </div>
                <h2 className="font-headline text-[22px] leading-[28px] font-bold text-on-surface text-balance">
                  Data Structures &amp; Algorithms
                </h2>
                <p className="text-[13px] text-on-surface-variant">
                  EM-4 Building • Room 302 • 4m walk
                </p>
              </div>

              {/* Dramatic Circular Countdown SVG */}
              <div className="relative w-24 h-24 flex-shrink-0 flex items-center justify-center">
                <svg
                  className="w-24 h-24 -rotate-90 drop-shadow-[0_0_12px_rgba(255,122,47,0.35)]"
                  viewBox="0 0 88 88"
                  aria-label={`${minutesLeft} minutes remaining`}
                >
                  <circle cx="44" cy="44" r="36" fill="none" stroke="#2B2933" strokeWidth="6" />
                  <circle
                    cx="44"
                    cy="44"
                    r="36"
                    fill="none"
                    stroke="#FF7A2F"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-headline text-[22px] font-bold text-on-surface tabular-nums leading-none">
                    {minutesLeft}m
                  </span>
                  <span className="text-[11px] font-semibold text-on-surface-variant leading-none mt-1 tabular-nums">
                    {secondsPulse > 0 ? `${59 - secondsPulse}s` : 'left'}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-outline-variant/80 flex items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-semibold text-on-surface block">
                  Smart Break Plan Ready
                </span>
                <span className="text-[13px] text-on-surface-variant">
                  Food + water refill fits cleanly
                </span>
              </div>
              <button
                type="button"
                onClick={() => navigateStudent('home', 'rush-mode')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-full bg-primary-container text-on-primary-container font-label text-[13px] font-semibold whitespace-nowrap shadow-[0_8px_24px_-4px_rgba(255,122,47,0.55)] hover:brightness-110 transition-transform active:scale-95"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  bolt
                </span>
                <span>Rush Mode</span>
              </button>
            </div>
          </section>

          {/* Floating Active Order Status Pill */}
          {activeOrder && (
            <section>
              <button
                type="button"
                onClick={() => {
                  setActiveOrderId(activeOrder.id);
                  navigateStudent('home', 'qr-pickup');
                }}
                className="w-full text-left rounded-xl bg-surface-container-low/95 backdrop-blur-md border border-outline-variant p-4 flex items-center justify-between gap-3 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.6)] hover:bg-surface-container transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-lg bg-surface-container-high border border-outline-variant flex items-center justify-center text-primary flex-shrink-0">
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      qr_code_2
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[15px] font-semibold text-on-surface tabular-nums">
                        Order {activeOrder.id}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full bg-surface-container-high text-[11px] font-semibold ${statusTone}`}
                      >
                        {activeOrder.status}
                      </span>
                    </div>
                    <p className="text-[13px] text-on-surface-variant truncate">
                      {activeOrder.items.map((i) => i.name).join(', ')} •{' '}
                      {activeOrder.pickupPoint.split('•')[0].trim()} • {activeOrder.etaMinutes}m
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-primary flex-shrink-0" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </section>
          )}

          {/* Signature Dual Feature Cards: Aqua Water + Orange Campus Map */}
          <section className="grid grid-cols-2 gap-3 items-stretch">
            <button
              type="button"
              onClick={() => {
                setSelectedWaterBuilding('em-4');
                setSelectedWaterFloor('2');
                navigateStudent('water', 'none');
              }}
              className="text-left rounded-xl bg-surface-container border border-secondary/35 p-4 flex flex-col justify-between gap-4 shadow-[0_16px_36px_-14px_rgba(56,189,248,0.22)] hover:bg-surface-container-high transition-colors"
            >
              <div className="flex items-center justify-between w-full">
                <div className="w-10 h-10 rounded-full bg-secondary-container/15 border border-secondary/40 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    water_drop
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-secondary-container/15 text-secondary text-[11px] font-semibold tabular-nums">
                  2m walk
                </span>
              </div>
              <div>
                <span className="text-[11px] font-semibold text-secondary block">Hydration</span>
                <h3 className="font-headline text-[17px] font-semibold text-on-surface mt-0.5">
                  Nearest Water
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-0.5">
                  EM-4 Floor 2 • Chilled
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedBuildingNode('main-campus');
                navigateStudent('map', 'none');
              }}
              className="text-left rounded-xl bg-surface-container border border-primary/35 p-4 flex flex-col justify-between gap-4 shadow-[0_16px_36px_-14px_rgba(255,122,47,0.2)] hover:bg-surface-container-high transition-colors"
            >
              <div className="flex items-center justify-between w-full">
                <div className="w-10 h-10 rounded-full bg-primary-container/15 border border-primary/40 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    hub
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant text-[11px] font-semibold tabular-nums">
                  {CAMPUS_NODES.length} nodes
                </span>
              </div>
              <div>
                <span className="text-[11px] font-semibold text-primary block">Navigation</span>
                <h3 className="font-headline text-[17px] font-semibold text-on-surface mt-0.5">
                  Campus Map
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-0.5">Main → EM-4 • 4m</p>
              </div>
            </button>
          </section>
        </div>

        {/* Right Column (5 cols on desktop): Featured Food + Budget Bites + Saved Shortcuts */}
        <div className="lg:col-span-5 flex flex-col gap-7">
          {/* Cinematic Featured Food Hero */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-[18px] font-semibold text-on-surface">
                Featured on Campus
              </h2>
              <button
                type="button"
                onClick={() => navigateStudent('food', 'none')}
                className="text-[13px] font-semibold text-primary hover:underline"
              >
                Full menu →
              </button>
            </div>

            <article className="rounded-xl bg-surface-container border border-outline-variant overflow-hidden shadow-[0_24px_48px_-16px_rgba(0,0,0,0.75)]">
              <div className="relative h-56">
                <ResilientImage
                  src={featuredCombo.image}
                  alt={featuredCombo.name}
                  fallbackLabel={featuredCombo.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-surface-dim/35 to-transparent" />
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-surface-container-lowest/85 backdrop-blur-md text-primary text-[11px] font-semibold border border-outline-variant">
                    Best Value • {featuredCombo.prepMinutes}m prep
                  </span>
                  <span className="px-3 py-1 rounded-full bg-surface-container-lowest/85 backdrop-blur-md text-on-surface text-[11px] font-semibold border border-outline-variant">
                    {featuredCombo.rating} ★
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold text-primary block">
                      {featuredCombo.canteen}
                    </span>
                    <h3 className="font-headline text-[22px] font-bold text-on-surface leading-tight">
                      {featuredCombo.name}
                    </h3>
                    <p className="text-[13px] text-on-surface-variant">
                      {featuredCombo.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Quick add ${featuredCombo.name}`}
                    onClick={() => addToCart(featuredCombo.id)}
                    className="px-4 py-2 min-h-[40px] rounded-full bg-primary-container text-on-primary-container font-headline text-[15px] font-semibold tabular-nums shadow-[0_8px_20px_-4px_rgba(255,122,47,0.5)] flex-shrink-0 hover:brightness-110 active:scale-95 transition-transform"
                  >
                    ₹{featuredCombo.price} +
                  </button>
                </div>
              </div>
            </article>
          </section>

          {/* Budget Meals Strip */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-[18px] font-semibold text-on-surface">
                Budget Bites Under ₹60
              </h2>
              <span className="text-[11px] font-semibold text-on-surface-variant">Fast prep</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {budgetItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => addToCart(item.id)}
                  className="text-left rounded-lg bg-surface-container border border-outline-variant p-2 flex flex-col gap-1 shadow-lg hover:border-primary/50 transition-colors"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.name}
                    fallbackLabel={item.name}
                    className="w-full h-20 object-cover rounded-sm"
                  />
                  <span className="font-title text-[13px] font-semibold text-on-surface truncate w-full">
                    {item.name}
                  </span>
                  <span className="text-[11px] font-semibold text-primary tabular-nums">
                    ₹{item.price} • {item.prepMinutes}m
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Saved Facility Shortcuts */}
          <section className="flex flex-col gap-2">
            <h2 className="font-headline text-[18px] font-semibold text-on-surface">
              Saved Shortcuts
            </h2>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => navigateStudent('food', 'none')}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-full bg-surface-container-high border border-outline-variant text-[13px] font-semibold text-on-surface hover:border-primary/50 transition-colors"
              >
                <span className="material-symbols-outlined text-[15px] text-primary" aria-hidden="true">
                  restaurant
                </span>
                Main Canteen
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedWaterBuilding('em-4');
                  setSelectedWaterFloor('2');
                  navigateStudent('water', 'none');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-full bg-surface-container-high border border-outline-variant text-[13px] font-semibold text-on-surface hover:border-secondary/50 transition-colors"
              >
                <span className="material-symbols-outlined text-[15px] text-secondary" aria-hidden="true">
                  water_drop
                </span>
                EM-4 Lab 204
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedBuildingNode('dn-20');
                  navigateStudent('map', 'none');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-full bg-surface-container-high border border-outline-variant text-[13px] font-semibold text-on-surface hover:border-primary/50 transition-colors"
              >
                <span
                  className="material-symbols-outlined text-[15px] text-on-surface-variant"
                  aria-hidden="true"
                >
                  menu_book
                </span>
                DN-20 Library
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
