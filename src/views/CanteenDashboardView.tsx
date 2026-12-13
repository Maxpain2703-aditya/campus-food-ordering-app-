import React, { useMemo, useState } from 'react';
import { useNexora } from '../context/NexoraContext';
import { OpsSidebar } from '../components/OpsSidebar';
import { OrderStatus, StockStatus } from '../types/nexora';

export const CanteenDashboardView: React.FC = () => {
  const { orders, updateOrderStatus, validateOrderByPin, menuItems, updateMenuStock } =
    useNexora();

  const [section, setSection] = useState<'live' | 'scheduled' | 'menu'>('live');
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [pinInput, setPinInput] = useState('4829');
  const [validationResult, setValidationResult] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const counts = useMemo(() => {
    const preparing = orders.filter((o) => o.status === 'Preparing').length;
    const packed = orders.filter((o) => o.status === 'Packed').length;
    const ready = orders.filter((o) => o.status === 'Ready').length;
    const rush = orders.filter((o) => o.isRushMode && o.status !== 'Collected').length;
    const scheduled = orders.filter((o) => Boolean(o.scheduledFor)).length;
    return {
      all: orders.length,
      preparing,
      packed,
      ready,
      rush,
      scheduled: scheduled + 8, // includes upcoming 11:00 AM batch
    };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    let base = orders;
    if (section === 'scheduled') {
      base = orders.filter((o) => Boolean(o.scheduledFor) || o.isRushMode);
    }
    if (statusFilter === 'All') return base;
    return base.filter((o) => o.status === statusFilter);
  }, [orders, section, statusFilter]);

  const prepLoadPercent = Math.min(95, 48 + counts.preparing * 10);

  const handleValidatePin = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateOrderByPin(pinInput);
    setValidationResult({ ok: res.ok, message: res.message });
  };

  const cycleStock = (id: string, current: StockStatus) => {
    const next: StockStatus =
      current === 'In Stock' ? 'Low' : current === 'Low' ? 'Paused' : 'In Stock';
    updateMenuStock(id, next);
  };

  const renderOrderAction = (orderId: string, status: OrderStatus, pickupPoint: string) => {
    if (status === 'Preparing') {
      const needsShelf = pickupPoint.startsWith('Counter');
      return (
        <button
          type="button"
          onClick={() =>
            updateOrderStatus(
              orderId,
              'Packed',
              needsShelf ? 'Express Shelf A • Slot 05' : pickupPoint
            )
          }
          className="px-3 py-1.5 rounded-full bg-primary-container text-on-primary-container text-[11px] font-label font-semibold hover:brightness-110 whitespace-nowrap"
        >
          {needsShelf ? 'Assign Shelf' : 'Mark Packed'}
        </button>
      );
    }
    if (status === 'Packed') {
      return (
        <button
          type="button"
          onClick={() => updateOrderStatus(orderId, 'Ready')}
          className="px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-label font-semibold hover:brightness-110 whitespace-nowrap"
        >
          Notify Student
        </button>
      );
    }
    if (status === 'Ready') {
      const nextSlot = pickupPoint.includes('Shelf B')
        ? 'Express Shelf A • Slot 04'
        : 'Express Shelf B • Slot 04';
      return (
        <button
          type="button"
          onClick={() => updateOrderStatus(orderId, 'Ready', nextSlot)}
          className="px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant text-[11px] font-semibold text-on-surface hover:bg-surface-container-highest whitespace-nowrap"
        >
          Reassign
        </button>
      );
    }
    return (
      <span className="text-[11px] font-semibold text-on-surface-variant">Completed</span>
    );
  };

  const menuDisplayList =
    section === 'menu'
      ? menuItems
      : menuItems.filter((m) =>
          ['kolkata-chicken-roll', 'student-combo', 'momos', 'veg-fried-rice'].includes(m.id)
        );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface">
      <OpsSidebar canteenSection={section} onSelectCanteenSection={setSection} />

      <main className="flex-1 p-5 md:p-6 flex flex-col gap-6 overflow-x-hidden">
        {/* Top Bar */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[13px] font-semibold text-primary">
              Main Campus • Kitchen Command
            </p>
            <h1 className="font-headline text-[28px] md:text-[32px] font-bold text-on-surface">
              Canteen Operations
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="px-4 py-2 rounded-full bg-surface-container border border-outline-variant text-[13px] font-semibold text-warning tabular-nums">
              Prep Load: {prepLoadPercent}%
            </span>
            <span className="px-4 py-2 rounded-full bg-primary-container text-on-primary-container font-label text-[13px] font-semibold">
              Rush Window: 11:00 AM
            </span>
          </div>
        </header>

        {/* KPI Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl bg-surface-container border border-outline-variant p-4">
            <span className="text-[11px] font-semibold text-on-surface-variant">
              Live Incoming Orders
            </span>
            <p className="font-headline text-[36px] md:text-[40px] leading-tight font-bold text-on-surface tabular-nums mt-1">
              {10 + counts.all}
            </p>
            <span className="text-[11px] font-semibold text-primary">
              {3 + counts.rush} Rush Mode priority
            </span>
          </div>

          <div className="rounded-xl bg-surface-container border border-outline-variant p-4">
            <span className="text-[11px] font-semibold text-on-surface-variant">
              Avg Prep Time
            </span>
            <p className="font-headline text-[36px] md:text-[40px] leading-tight font-bold text-on-surface tabular-nums mt-1">
              5.4m
            </p>
            <span className="text-[11px] font-semibold text-success">
              1.2m faster than target
            </span>
          </div>

          <div className="rounded-xl bg-surface-container border border-outline-variant p-4">
            <span className="text-[11px] font-semibold text-on-surface-variant">
              Scheduled Pickups
            </span>
            <p className="font-headline text-[36px] md:text-[40px] leading-tight font-bold text-on-surface tabular-nums mt-1">
              {counts.scheduled}
            </p>
            <span className="text-[11px] font-semibold text-on-surface-variant">
              Next batch at 11:00 AM
            </span>
          </div>

          <div className="rounded-xl bg-surface-container border border-outline-variant p-4">
            <span className="text-[11px] font-semibold text-on-surface-variant">
              Ready on Shelves
            </span>
            <p className="font-headline text-[36px] md:text-[40px] leading-tight font-bold text-success tabular-nums mt-1">
              {5 + counts.ready}
            </p>
            <span className="text-[11px] font-semibold text-on-surface-variant">
              Awaiting QR scan
            </span>
          </div>
        </section>

        {/* 12-Col Main Grid */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* Live Incoming Orders & Pickup Point Assignment */}
          <div className="xl:col-span-8 rounded-xl bg-surface-container border border-outline-variant p-5 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-headline text-[22px] font-bold text-on-surface">
                {section === 'scheduled' ? 'Scheduled & Rush Pickups' : 'Live Incoming Orders'}
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { label: `All (${counts.all})`, value: 'All' },
                    { label: `Preparing (${counts.preparing})`, value: 'Preparing' },
                    { label: `Ready (${counts.ready})`, value: 'Ready' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setStatusFilter(tab.value)}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                      statusFilter === tab.value
                        ? 'bg-primary-container text-on-primary-container'
                        : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant text-[11px] font-semibold text-on-surface-variant">
                    <th className="pb-3 font-label">Order</th>
                    <th className="pb-3 font-label">Items</th>
                    <th className="pb-3 font-label">Pickup Point</th>
                    <th className="pb-3 font-label">Status</th>
                    <th className="pb-3 font-label text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant text-[13px]">
                  {filteredOrders.map((order) => {
                    const statusColor =
                      order.status === 'Ready'
                        ? 'text-success'
                        : order.status === 'Preparing'
                        ? 'text-warning'
                        : order.status === 'Collected'
                        ? 'text-secondary'
                        : 'text-on-surface';
                    return (
                      <tr key={order.id} className="hover:bg-surface-container-low/50">
                        <td className="py-4 pr-3 font-mono text-[13px] font-semibold text-primary tabular-nums whitespace-nowrap">
                          {order.id}
                        </td>
                        <td className="py-4 pr-3 text-on-surface">
                          {order.items.map((i) => `${i.name} (${i.quantity})`).join(', ')}
                          {order.isRushMode && ' • Rush Mode'}
                        </td>
                        <td className="py-4 pr-3 text-on-surface-variant whitespace-nowrap">
                          {order.pickupPoint}
                          {order.scheduledFor ? ` (Scheduled ${order.scheduledFor})` : ''}
                        </td>
                        <td className="py-4 pr-3 whitespace-nowrap">
                          <span
                            className={`px-3 py-1 rounded-full bg-surface-container-high text-[11px] font-semibold ${statusColor}`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4 text-right whitespace-nowrap">
                          {renderOrderAction(order.id, order.status, order.pickupPoint)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: QR Validation & Menu Availability */}
          <div className="xl:col-span-4 flex flex-col gap-4">
            {/* QR Pickup Validation */}
            <form
              onSubmit={handleValidatePin}
              className="rounded-xl bg-surface-container border border-outline-variant p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-[18px] font-semibold text-on-surface">
                  QR Pickup Validation
                </h2>
                <span className="material-symbols-outlined text-primary" aria-hidden="true">
                  qr_code_scanner
                </span>
              </div>
              <p className="text-[13px] text-on-surface-variant">
                Enter backup PIN or scan student pass to release shelf order.
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  aria-label="Backup PIN"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  className="flex-1 rounded-lg bg-surface-container-low border border-outline-variant px-3 py-2.5 font-mono text-[13px] font-semibold text-on-surface tracking-widest tabular-nums focus:border-primary focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-label text-[13px] font-semibold hover:brightness-110 whitespace-nowrap"
                >
                  Validate
                </button>
              </div>
              {validationResult && (
                <p
                  className={`text-[12px] font-semibold ${
                    validationResult.ok ? 'text-success' : 'text-error'
                  }`}
                >
                  {validationResult.message}
                </p>
              )}
            </form>

            {/* Menu Availability */}
            <div className="rounded-xl bg-surface-container border border-outline-variant p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-[18px] font-semibold text-on-surface">
                  Menu Availability
                </h2>
                <span className="text-[11px] font-semibold text-on-surface-variant">
                  Tap to toggle
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {menuDisplayList.map((item) => {
                  const badgeClass =
                    item.stockStatus === 'In Stock'
                      ? 'bg-surface-container-high text-success'
                      : item.stockStatus === 'Low'
                      ? 'bg-surface-container-high text-warning'
                      : 'bg-error-container text-on-error-container';
                  const badgeText =
                    item.stockStatus === 'Low'
                      ? `Low (${item.stockLeft ?? 8} left)`
                      : item.stockStatus;

                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between py-2 border-b last:border-b-0 border-outline-variant"
                    >
                      <span
                        className={`text-[13px] ${
                          item.stockStatus === 'Paused'
                            ? 'text-on-surface-variant'
                            : 'text-on-surface'
                        }`}
                      >
                        {item.name.replace('TIU ', '').replace('Kolkata ', '')} (₹{item.price})
                      </span>
                      <button
                        type="button"
                        onClick={() => cycleStock(item.id, item.stockStatus)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-transform active:scale-95 ${badgeClass}`}
                      >
                        {badgeText}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
