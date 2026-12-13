import React from 'react';
import { useNexora } from '../context/NexoraContext';

export const QrPickupView: React.FC = () => {
  const { orders, activeOrderId, setActiveOrderId, navigateStudent } = useNexora();

  const order = orders.find((o) => o.id === activeOrderId) ?? orders[0];

  if (!order) {
    return (
      <div className="px-5 md:px-8 py-12 text-center">
        <p className="font-headline text-[20px] text-on-surface">No active pickup passes</p>
        <button
          type="button"
          onClick={() => navigateStudent('food', 'none')}
          className="mt-4 px-5 py-2.5 rounded-full bg-primary-container text-on-primary-container font-label text-[13px] font-semibold"
        >
          Browse Campus Menu
        </button>
      </div>
    );
  }

  const statusTone =
    order.status === 'Ready' || order.status === 'Collected'
      ? 'text-success'
      : 'text-warning';

  const isPackedOrBeyond =
    order.status === 'Packed' || order.status === 'Ready' || order.status === 'Collected';
  const isReadyOrBeyond = order.status === 'Ready' || order.status === 'Collected';
  const isCollected = order.status === 'Collected';

  const steps: {
    label: string;
    time: string;
    state: 'done' | 'active' | 'pending';
    icon?: string;
  }[] = [
    { label: 'Confirmed', time: order.timeline.confirmedAt, state: 'done' },
    {
      label: 'Preparing',
      time: order.timeline.preparingAt ?? 'In progress',
      state: isPackedOrBeyond ? 'done' : 'active',
    },
    {
      label: 'Packed',
      time: order.timeline.packedAt ?? 'Pending',
      state: isReadyOrBeyond ? 'done' : order.status === 'Packed' ? 'active' : 'pending',
    },
    {
      label: 'Ready for Pickup',
      time: order.timeline.readyAt ?? 'Pending',
      state: isCollected ? 'done' : order.status === 'Ready' ? 'active' : 'pending',
      icon: 'qr_code_2',
    },
    {
      label: 'Collected',
      time: order.timeline.collectedAt ?? 'Pending',
      state: isCollected ? 'done' : 'pending',
    },
  ];

  const shelfLabel = order.pickupPoint.split('•')[0].trim();

  return (
    <div className="px-5 md:px-8 pt-4 pb-12 flex flex-col gap-6 max-w-4xl mx-auto">
      {/* Contextual Task Flow Header */}
      <header className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigateStudent('home', 'none')}
          aria-label="Back to Home"
          className="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container-highest transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_back
          </span>
        </button>
        <div className="text-center">
          <span className="font-headline text-[17px] font-semibold text-on-surface block">
            Pickup Pass
          </span>
          <span className="font-mono text-[11px] font-semibold text-primary tabular-nums">
            {order.id}
          </span>
        </div>
        <span
          className={`px-3 py-1 rounded-full bg-surface-container-high text-[11px] font-semibold border border-outline-variant ${statusTone}`}
        >
          {order.status}
        </span>
      </header>

      {/* Switch between orders if multiple exist */}
      {orders.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {orders.slice(0, 5).map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setActiveOrderId(o.id)}
              className={`px-3 py-1.5 rounded-full font-mono text-[11px] font-semibold whitespace-nowrap border transition-colors ${
                o.id === order.id
                  ? 'bg-primary-container text-on-primary-container border-primary-container'
                  : 'bg-surface-container border-outline-variant text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {o.id} • {o.status}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Luxury QR Pass Card */}
        <section className="md:col-span-6 rounded-xl bg-surface-container border border-outline-variant p-5 flex flex-col items-center gap-4 text-center">
          <div>
            <p className="text-[13px] font-semibold text-primary">{order.canteen}</p>
            <h1 className="font-headline text-[24px] leading-[30px] font-bold text-on-surface mt-0.5">
              {order.pickupPoint}
            </h1>
            <p className="text-[13px] text-on-surface-variant mt-1">
              {order.items.map((i) => `${i.name} (${i.quantity})`).join(' • ')}
            </p>
          </div>

          {/* Crisp High-Contrast QR Code Frame */}
          <div className="p-4 rounded-xl bg-on-surface shadow-xl">
            <svg
              viewBox="0 0 140 140"
              className="w-44 h-44"
              role="img"
              aria-label={`Order ${order.id} Pickup QR Code`}
            >
              <rect width="140" height="140" fill="#FFFFFF" />
              <rect x="10" y="10" width="36" height="36" rx="4" fill="#0F0D16" />
              <rect x="16" y="16" width="24" height="24" rx="2" fill="#FFFFFF" />
              <rect x="22" y="22" width="12" height="12" rx="1" fill="#0F0D16" />

              <rect x="94" y="10" width="36" height="36" rx="4" fill="#0F0D16" />
              <rect x="100" y="16" width="24" height="24" rx="2" fill="#FFFFFF" />
              <rect x="106" y="22" width="12" height="12" rx="1" fill="#0F0D16" />

              <rect x="10" y="94" width="36" height="36" rx="4" fill="#0F0D16" />
              <rect x="16" y="100" width="24" height="24" rx="2" fill="#FFFFFF" />
              <rect x="22" y="106" width="12" height="12" rx="1" fill="#0F0D16" />

              <rect x="54" y="12" width="8" height="8" fill="#0F0D16" />
              <rect x="70" y="12" width="16" height="8" fill="#0F0D16" />
              <rect x="54" y="28" width="16" height="8" fill="#0F0D16" />
              <rect x="78" y="28" width="8" height="16" fill="#0F0D16" />
              <rect x="12" y="54" width="16" height="8" fill="#0F0D16" />
              <rect x="36" y="54" width="8" height="16" fill="#0F0D16" />
              <rect x="54" y="54" width="32" height="32" rx="6" fill="#FF7A2F" />
              <rect x="64" y="64" width="12" height="12" rx="2" fill="#FFFFFF" />
              <rect x="94" y="54" width="16" height="8" fill="#0F0D16" />
              <rect x="118" y="54" width="12" height="16" fill="#0F0D16" />
              <rect x="12" y="70" width="16" height="16" fill="#0F0D16" />
              <rect x="94" y="70" width="16" height="16" fill="#0F0D16" />
              <rect x="54" y="94" width="8" height="16" fill="#0F0D16" />
              <rect x="70" y="94" width="16" height="8" fill="#0F0D16" />
              <rect x="94" y="94" width="16" height="16" fill="#0F0D16" />
              <rect x="118" y="94" width="12" height="12" fill="#0F0D16" />
              <rect x="54" y="118" width="24" height="12" fill="#0F0D16" />
              <rect x="86" y="118" width="16" height="12" fill="#0F0D16" />
              <rect x="110" y="114" width="20" height="16" fill="#0F0D16" />
            </svg>
          </div>

          {/* Backup PIN */}
          <div className="w-full rounded-lg bg-surface-container-low border border-outline-variant p-3 flex items-center justify-between">
            <div className="text-left">
              <span className="text-[11px] font-semibold text-on-surface-variant block">
                Backup Pickup PIN
              </span>
              <span className="text-[13px] text-on-surface">Use if scanner is busy</span>
            </div>
            <span className="font-mono text-[22px] font-bold text-primary tracking-widest tabular-nums">
              {order.pin}
            </span>
          </div>

          <p className="text-[13px] text-on-surface-variant">
            Scan at the {shelfLabel} kiosk beside Main Canteen Exit 2. No counter queue required.
          </p>
        </section>

        {/* Order Tracking Timeline */}
        <section className="md:col-span-6 rounded-xl bg-surface-container border border-outline-variant p-5 flex flex-col gap-4">
          <h2 className="font-headline text-[18px] font-semibold text-on-surface">
            Order Status
          </h2>

          <div className="flex flex-col gap-4">
            {steps.map((step) => (
              <div key={step.label} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {step.state === 'done' ? (
                    <span className="w-6 h-6 rounded-full bg-success text-on-success flex items-center justify-center">
                      <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                        check
                      </span>
                    </span>
                  ) : step.state === 'active' ? (
                    <span className="w-6 h-6 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                      <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                        {step.icon ?? 'schedule'}
                      </span>
                    </span>
                  ) : (
                    <span className="w-6 h-6 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center" />
                  )}

                  <span
                    className={`font-title text-[15px] font-semibold ${
                      step.state === 'active'
                        ? 'text-primary'
                        : step.state === 'done'
                        ? 'text-on-surface'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                <span
                  className={`font-mono text-[11px] font-semibold tabular-nums ${
                    step.state === 'active' ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {step.time}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
