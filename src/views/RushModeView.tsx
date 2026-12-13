import React, { useMemo, useState } from 'react';
import { useNexora } from '../context/NexoraContext';

interface BreakGoal {
  id: 'order-food' | 'refill-water' | 'collect-order' | 'switch-building';
  label: string;
  sub: string;
  icon: string;
  accent: 'primary' | 'secondary';
}

const GOALS: BreakGoal[] = [
  {
    id: 'order-food',
    label: 'Order Food',
    sub: '5m express',
    icon: 'restaurant',
    accent: 'primary',
  },
  {
    id: 'refill-water',
    label: 'Refill Water',
    sub: '2m on route',
    icon: 'water_drop',
    accent: 'secondary',
  },
  {
    id: 'collect-order',
    label: 'Collect Order',
    sub: 'Shelf B',
    icon: 'qr_code_scanner',
    accent: 'primary',
  },
  {
    id: 'switch-building',
    label: 'Switch Building',
    sub: 'Main → EM-4',
    icon: 'directions_walk',
    accent: 'primary',
  },
];

export const RushModeView: React.FC = () => {
  const { navigateStudent, activateRushPlanOrder } = useNexora();

  const [selectedGoals, setSelectedGoals] = useState<Record<BreakGoal['id'], boolean>>({
    'order-food': true,
    'refill-water': true,
    'collect-order': false,
    'switch-building': true,
  });

  const toggleGoal = (id: BreakGoal['id']) => {
    setSelectedGoals((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const plan = useMemo(() => {
    const steps: {
      title: string;
      subtitle: string;
      minutes: number;
      tone: 'primary' | 'secondary' | 'neutral';
    }[] = [];

    if (selectedGoals['order-food']) {
      steps.push({
        title: 'Express Food Prep',
        subtitle: 'Egg Roll at Main Canteen',
        minutes: 5,
        tone: 'primary',
      });
    }
    if (selectedGoals['order-food'] || selectedGoals['collect-order']) {
      steps.push({
        title: 'QR Shelf Pickup',
        subtitle: 'Express Shelf B • Zero queue',
        minutes: 1,
        tone: 'neutral',
      });
    }
    if (selectedGoals['switch-building']) {
      steps.push({
        title: 'Walk to EM-4 Building',
        subtitle: 'Covered skywalk shortcut',
        minutes: 4,
        tone: 'neutral',
      });
    }
    if (selectedGoals['refill-water']) {
      steps.push({
        title: 'Refill Water',
        subtitle: 'EM-4 Floor 2 near Lab 204',
        minutes: 2,
        tone: 'secondary',
      });
    }

    const totalMinutes = steps.reduce((acc, s) => acc + s.minutes, 0);
    const bufferMinutes = Math.max(0, 18 - totalMinutes);
    const arriveMinute = 42 + totalMinutes;
    const arriveLabel = `10:${String(arriveMinute).padStart(2, '0')} AM`;

    return { steps, totalMinutes, bufferMinutes, arriveLabel };
  }, [selectedGoals]);

  const handleActivate = () => {
    activateRushPlanOrder(selectedGoals['order-food']);
    navigateStudent('home', 'qr-pickup');
  };

  return (
    <div className="px-5 md:px-8 pt-4 pb-28 md:pb-12 flex flex-col gap-6 max-w-4xl mx-auto">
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
            Rush Mode
          </span>
          <span className="text-[11px] font-semibold text-primary">Smart Break Planner</span>
        </div>
        <span className="px-3 py-1.5 rounded-full bg-primary-container text-on-primary-container font-headline text-[13px] font-semibold tabular-nums">
          18m
        </span>
      </header>

      {/* Urgency Hero Banner */}
      <section className="rounded-xl bg-surface-container border border-outline-variant p-5 flex flex-col gap-2.5">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary" aria-hidden="true">
            bolt
          </span>
          <span className="text-[13px] font-semibold text-primary">Break Window Active</span>
        </div>
        <h1 className="font-headline text-[24px] leading-[30px] font-bold text-on-surface text-balance">
          You have 18 minutes before your next class
        </h1>
        <p className="text-[13px] text-on-surface-variant">
          Data Structures &amp; Algorithms • EM-4 Building, Room 302 at 11:00 AM
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Break Goals Selector */}
        <section className="md:col-span-5 flex flex-col gap-3">
          <h2 className="font-headline text-[18px] font-semibold text-on-surface">
            What do you need to fit in?
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {GOALS.map((goal) => {
              const pressed = selectedGoals[goal.id];
              const borderClass = pressed
                ? goal.accent === 'secondary'
                  ? 'bg-surface-container-high border-secondary'
                  : 'bg-surface-container-high border-primary'
                : 'bg-surface-container border-outline-variant';
              const iconClass = pressed
                ? goal.accent === 'secondary'
                  ? 'text-secondary'
                  : 'text-primary'
                : 'text-on-surface-variant';

              return (
                <button
                  key={goal.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => toggleGoal(goal.id)}
                  className={`rounded-lg border p-3 min-h-[68px] flex items-center gap-2 text-left transition-colors ${borderClass}`}
                >
                  <span className={`material-symbols-outlined ${iconClass}`} aria-hidden="true">
                    {goal.icon}
                  </span>
                  <div className="min-w-0">
                    <span className="font-title text-[13px] font-semibold text-on-surface block truncate">
                      {goal.label}
                    </span>
                    <span className="text-[11px] font-semibold text-on-surface-variant block">
                      {goal.sub}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Recommended Break Plan Timeline */}
        <section className="md:col-span-7 rounded-xl bg-surface-container border border-outline-variant p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-headline text-[18px] font-semibold text-on-surface">
                Recommended Break Plan
              </h2>
              <p className="text-[13px] text-on-surface-variant tabular-nums">
                {plan.totalMinutes}m total • {plan.bufferMinutes}m safe buffer
              </p>
            </div>
            <span
              className={`px-3 py-1 rounded-full bg-surface-container-high text-[11px] font-semibold ${
                plan.bufferMinutes >= 3 ? 'text-success' : 'text-warning'
              }`}
            >
              {plan.bufferMinutes >= 3 ? 'On Time' : 'Tight'}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {plan.steps.map((step, index) => {
              const badgeClass =
                step.tone === 'primary'
                  ? 'bg-primary-container text-on-primary-container'
                  : step.tone === 'secondary'
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'bg-surface-container-high text-on-surface border border-outline-variant';
              const minTone =
                step.tone === 'primary'
                  ? 'text-primary'
                  : step.tone === 'secondary'
                  ? 'text-secondary'
                  : 'text-on-surface';

              return (
                <div key={step.title} className="flex items-start gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-headline text-[13px] font-semibold tabular-nums flex-shrink-0 ${badgeClass}`}
                  >
                    {index + 1}
                  </div>
                  <div className="flex-1 flex items-center justify-between border-b border-outline-variant pb-2">
                    <div>
                      <h3 className="font-title text-[15px] font-semibold text-on-surface">
                        {step.title}
                      </h3>
                      <p className="text-[13px] text-on-surface-variant">{step.subtitle}</p>
                    </div>
                    <span className={`font-mono text-[13px] font-semibold tabular-nums ${minTone}`}>
                      {step.minutes}m
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Final Buffer Row */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-surface-container-high text-success border border-outline-variant flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  check
                </span>
              </div>
              <div className="flex-1 flex items-center justify-between">
                <div>
                  <h3 className="font-title text-[15px] font-semibold text-success">
                    Safe Return-to-Class Buffer
                  </h3>
                  <p className="text-[13px] text-on-surface-variant">
                    Arrive at Room 302 by {plan.arriveLabel}
                  </p>
                </div>
                <span className="font-mono text-[13px] font-semibold text-success tabular-nums">
                  {plan.bufferMinutes}m
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Fixed Primary CTA Dock on Mobile / Inline on Desktop */}
      <div className="fixed md:static bottom-4 left-1/2 md:left-auto -translate-x-1/2 md:translate-x-0 w-[calc(100%-40px)] md:w-full max-w-[350px] md:max-w-md md:mx-auto z-40">
        <button
          type="button"
          onClick={handleActivate}
          className="w-full py-3.5 min-h-[48px] rounded-full bg-primary-container text-on-primary-container font-label text-[13px] font-semibold flex items-center justify-center gap-2 shadow-2xl hover:brightness-110 active:scale-[0.98] transition-all"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            bolt
          </span>
          <span>
            {selectedGoals['order-food']
              ? 'Activate Break Plan (₹50)'
              : 'Activate Route Plan'}
          </span>
        </button>
      </div>
    </div>
  );
};
