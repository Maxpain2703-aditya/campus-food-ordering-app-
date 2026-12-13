import React, { useMemo, useState } from 'react';
import { useNexora } from '../context/NexoraContext';
import { FoodCategory } from '../types/nexora';
import { ResilientImage } from '../components/ResilientImage';

const CATEGORIES: FoodCategory[] = ['All Items', 'Quick Bites', 'Rolls', 'Fried Rice', 'Drinks'];

export const FoodOrderingView: React.FC = () => {
  const {
    menuItems,
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    placeCartOrder,
    navigateStudent,
  } = useNexora();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>('All Items');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [pickupTiming, setPickupTiming] = useState<'express' | '11am'>('express');

  const spotlightDish =
    menuItems.find((m) => m.id === 'kolkata-chicken-roll') ?? menuItems[0];

  const mainListIds = [
    'student-combo',
    'momos',
    'chicken-fried-rice',
    'veg-fried-rice',
    'cold-coffee',
  ];
  const quickGrabIds = ['samosa', 'veg-sandwich', 'egg-roll'];

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      const catMatch = selectedCategory === 'All Items' || item.category === selectedCategory;
      const qMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.canteen.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [menuItems, searchQuery, selectedCategory]);

  const showQuickGrabGrid =
    selectedCategory === 'All Items' && searchQuery.trim() === '';

  const listItems = showQuickGrabGrid
    ? filteredItems.filter((item) => mainListIds.includes(item.id))
    : filteredItems;

  const quickGrabItems = showQuickGrabGrid
    ? filteredItems.filter((item) => quickGrabIds.includes(item.id))
    : [];

  const cartSummary = useMemo(() => {
    let totalCount = 0;
    let totalPrice = 0;
    let maxPrep = 0;
    let canteenName = 'Main Canteen';

    const detailed = cart
      .map((entry) => {
        const item = menuItems.find((m) => m.id === entry.menuItemId);
        if (!item) return null;
        totalCount += entry.quantity;
        totalPrice += item.price * entry.quantity;
        maxPrep = Math.max(maxPrep, item.prepMinutes);
        canteenName = item.canteen.replace('Main Campus Canteen', 'Main Canteen');
        return { item, quantity: entry.quantity };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    return { totalCount, totalPrice, maxPrep, canteenName, detailed };
  }, [cart, menuItems]);

  const getQtyInCart = (id: string) =>
    cart.find((c) => c.menuItemId === id)?.quantity ?? 0;

  const handleConfirmOrder = () => {
    const order = placeCartOrder({
      isRushMode: pickupTiming === 'express',
      scheduledFor: pickupTiming === '11am' ? '11:00 AM' : undefined,
    });
    if (order) {
      setCheckoutOpen(false);
      navigateStudent('food', 'qr-pickup');
    }
  };

  return (
    <div className="px-5 md:px-8 pt-1 pb-40 md:pb-24 flex flex-col gap-6">
      {/* Title & Search */}
      <section className="flex flex-col gap-3 pt-1">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[13px] font-semibold text-primary tracking-wide">
              Skip the queue
            </p>
            <h1 className="font-headline text-[30px] leading-[34px] md:text-[34px] font-bold text-on-surface tracking-tight">
              Campus Dining
            </h1>
          </div>
          <span className="px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant text-[11px] font-semibold text-success">
            3 Canteens Live
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="relative md:col-span-5">
            <span
              className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              aria-label="Search campus food"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search rolls, rice, momos, canteens..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-surface-container border border-outline-variant text-[13px] text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
            />
          </div>

          {/* Category Chips */}
          <div className="md:col-span-7 flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 min-h-[40px] rounded-full font-label text-[11px] font-semibold whitespace-nowrap shrink-0 transition-all ${
                    active
                      ? 'bg-primary-container text-on-primary-container shadow-[0_6px_16px_-4px_rgba(255,122,47,0.45)]'
                      : 'bg-surface-container-high border border-outline-variant text-on-surface hover:bg-surface-container-highest'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Split on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chef's Spotlight Hero Dish */}
        <section className="lg:col-span-5 flex flex-col gap-3">
          <h2 className="font-headline text-[18px] font-semibold text-on-surface">
            Chef&apos;s Spotlight
          </h2>
          <article className="rounded-xl bg-surface-container border border-outline-variant overflow-hidden shadow-[0_24px_48px_-14px_rgba(0,0,0,0.8)]">
            <div className="relative h-56 lg:h-72">
              <ResilientImage
                src={spotlightDish.image}
                alt={spotlightDish.name}
                fallbackLabel={spotlightDish.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-surface-dim/30 to-transparent" />
              <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
                <span className="px-3 py-1 rounded-full bg-surface-container-lowest/85 backdrop-blur-md text-primary text-[11px] font-semibold border border-outline-variant">
                  {spotlightDish.rating} ★
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-lowest/85 backdrop-blur-md text-on-surface text-[11px] font-semibold border border-outline-variant">
                  {spotlightDish.prepMinutes}m prep
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold text-primary">
                    {spotlightDish.canteen}
                  </p>
                  <h3 className="font-headline text-[22px] font-bold text-on-surface leading-tight">
                    {spotlightDish.name}
                  </h3>
                  <p className="text-[12px] text-on-surface-variant hidden lg:block mt-1">
                    {spotlightDish.description}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={spotlightDish.stockStatus === 'Paused'}
                  onClick={() => addToCart(spotlightDish.id)}
                  className="px-4 py-1.5 min-h-[40px] rounded-full bg-primary-container text-on-primary-container font-headline text-[15px] font-semibold tabular-nums shadow-[0_6px_18px_-4px_rgba(255,122,47,0.5)] hover:brightness-110 active:scale-95 transition-transform whitespace-nowrap disabled:opacity-50"
                >
                  {spotlightDish.stockStatus === 'Paused'
                    ? 'Paused'
                    : `₹${spotlightDish.price} +`}
                </button>
              </div>
            </div>
          </article>
        </section>

        {/* Recommended & Full Campus Menu */}
        <section className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-[18px] font-semibold text-on-surface">
              Popular Across TIU
            </h2>
            <span className="text-[11px] font-semibold text-on-surface-variant tabular-nums">
              {filteredItems.length} items
            </span>
          </div>

          {filteredItems.length === 0 ? (
            <div className="rounded-xl bg-surface-container border border-outline-variant p-8 text-center">
              <p className="font-title text-[15px] text-on-surface">
                No campus dishes match &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All Items');
                }}
                className="mt-3 px-4 py-2 rounded-full bg-primary-container text-on-primary-container text-[13px] font-semibold"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {listItems.map((item) => {
                const qty = getQtyInCart(item.id);
                const paused = item.stockStatus === 'Paused';
                return (
                  <article
                    key={item.id}
                    className={`rounded-xl bg-surface-container border border-outline-variant p-3 flex items-center gap-3 transition-colors ${
                      paused ? 'opacity-65' : 'hover:border-outline'
                    }`}
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      fallbackLabel={item.name}
                      className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <h3 className="font-title text-[15px] font-semibold text-on-surface truncate">
                            {item.name}
                          </h3>
                          {item.stockStatus === 'Low' && (
                            <span className="text-[11px] font-semibold text-warning whitespace-nowrap">
                              · {item.stockLeft ?? 8} left
                            </span>
                          )}
                          {paused && (
                            <span className="text-[11px] font-semibold text-error whitespace-nowrap">
                              · Paused
                            </span>
                          )}
                        </div>
                        <span className="font-headline text-[15px] font-semibold text-primary tabular-nums">
                          ₹{item.price}
                        </span>
                      </div>
                      <p className="text-[13px] text-on-surface-variant">
                        {item.canteen.replace('Main Campus Canteen', 'Main Canteen')} •{' '}
                        {item.prepMinutes}m prep • {item.rating} ★
                      </p>
                      <p className="text-[11px] font-semibold text-on-surface-variant mt-1 truncate">
                        {item.description}
                      </p>
                    </div>

                    {paused ? (
                      <span className="px-3 py-1.5 rounded-full bg-error-container text-on-error-container text-[11px] font-semibold flex-shrink-0">
                        Paused
                      </span>
                    ) : qty > 0 ? (
                      <div className="flex items-center gap-1.5 bg-surface-container-high border border-outline-variant rounded-full p-1 flex-shrink-0">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name}`}
                          onClick={() => removeFromCart(item.id)}
                          className="w-7 h-7 rounded-full bg-surface-container text-on-surface flex items-center justify-center hover:bg-surface-bright"
                        >
                          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                            remove
                          </span>
                        </button>
                        <span className="font-mono text-[13px] font-semibold text-on-surface px-1 tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name}`}
                          onClick={() => addToCart(item.id)}
                          className="w-7 h-7 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                            add
                          </span>
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        aria-label={`Add ${item.name}`}
                        onClick={() => addToCart(item.id)}
                        className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center flex-shrink-0 hover:brightness-110 active:scale-95 transition-transform"
                      >
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          add
                        </span>
                      </button>
                    )}
                  </article>
                );
              })}

              {/* Compact Quick-Grab Grid: Samosa ₹15, Veg Sandwich ₹45, Egg Roll ₹50 */}
              {quickGrabItems.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {quickGrabItems.map((item) => {
                    const qty = getQtyInCart(item.id);
                    const paused = item.stockStatus === 'Paused';
                    return (
                      <article
                        key={item.id}
                        className="rounded-lg bg-surface-container border border-outline-variant p-2 flex flex-col justify-between gap-1.5"
                      >
                        <ResilientImage
                          src={item.image}
                          alt={item.name}
                          fallbackLabel={item.name}
                          className="w-full h-16 object-cover rounded-sm"
                        />
                        <div>
                          <h3 className="font-title text-[13px] font-semibold text-on-surface truncate">
                            {item.name}
                          </h3>
                          <p className="text-[11px] font-semibold text-on-surface-variant">
                            {item.prepMinutes}m • {item.rating} ★
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-1">
                          <span className="font-headline text-[15px] font-semibold text-primary tabular-nums">
                            ₹{item.price}
                          </span>
                          <button
                            type="button"
                            disabled={paused}
                            aria-label={`Add ${item.name}`}
                            onClick={() => addToCart(item.id)}
                            className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-mono text-[11px] font-bold hover:brightness-110 disabled:opacity-40"
                          >
                            {qty > 0 ? (
                              qty
                            ) : (
                              <span
                                className="material-symbols-outlined text-[14px]"
                                aria-hidden="true"
                              >
                                add
                              </span>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {/* Floating Cart Summary Pill above Bottom Nav (Mobile + Desktop docked) */}
      {cartSummary.totalCount > 0 && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-40px)] max-w-[350px] md:max-w-md z-30">
          <button
            type="button"
            onClick={() => setCheckoutOpen(true)}
            className="w-full px-4 py-3 rounded-full bg-primary-container text-on-primary-container flex items-center justify-between shadow-2xl hover:brightness-110 active:scale-[0.99] transition-all"
          >
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-on-primary-container/15 font-headline text-[11px] font-semibold tabular-nums">
                {cartSummary.totalCount} {cartSummary.totalCount === 1 ? 'item' : 'items'}
              </span>
              <span className="font-label text-[13px] font-semibold">
                Pickup in {cartSummary.maxPrep}m • {cartSummary.canteenName}
              </span>
            </div>
            <span className="font-headline text-[15px] font-bold tabular-nums">
              ₹{cartSummary.totalPrice} →
            </span>
          </button>
        </div>
      )}

      {/* Checkout Bottom Sheet / Modal */}
      {checkoutOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm campus pickup order"
          className="fixed inset-0 z-50 bg-scrim/70 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4"
        >
          <div className="w-full max-w-md rounded-t-3xl md:rounded-2xl bg-surface-container border border-outline-variant p-5 flex flex-col gap-4 shadow-2xl">
            <div className="w-10 h-1.5 bg-outline rounded-full mx-auto md:hidden" />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold text-primary">Express Shelf Checkout</p>
                <h2 className="font-headline text-[20px] font-bold text-on-surface">
                  Review Your Order
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                aria-label="Close checkout"
                className="w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center text-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-1">
              {cartSummary.detailed.map(({ item, quantity }) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between py-2 border-b border-outline-variant"
                >
                  <div>
                    <p className="font-title text-[14px] font-semibold text-on-surface">
                      {item.name}
                    </p>
                    <p className="text-[12px] text-on-surface-variant tabular-nums">
                      ₹{item.price} × {quantity}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="w-7 h-7 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="font-mono text-[13px] tabular-nums">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => addToCart(item.id)}
                      className="w-7 h-7 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPickupTiming('express')}
                className={`p-3 rounded-xl border text-left transition-colors ${
                  pickupTiming === 'express'
                    ? 'bg-surface-container-high border-primary text-on-surface'
                    : 'bg-surface-container-low border-outline-variant text-on-surface-variant'
                }`}
              >
                <span className="text-[12px] font-semibold block">Express Shelf</span>
                <span className="text-[11px] text-primary">
                  Ready in {cartSummary.maxPrep}m
                </span>
              </button>
              <button
                type="button"
                onClick={() => setPickupTiming('11am')}
                className={`p-3 rounded-xl border text-left transition-colors ${
                  pickupTiming === '11am'
                    ? 'bg-surface-container-high border-primary text-on-surface'
                    : 'bg-surface-container-low border-outline-variant text-on-surface-variant'
                }`}
              >
                <span className="text-[12px] font-semibold block">Schedule 11:00 AM</span>
                <span className="text-[11px] text-on-surface-variant">Break window</span>
              </button>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  setCheckoutOpen(false);
                }}
                className="text-[13px] font-semibold text-on-surface-variant hover:text-error"
              >
                Clear bag
              </button>
              <button
                type="button"
                onClick={handleConfirmOrder}
                className="px-6 py-3 rounded-full bg-primary-container text-on-primary-container font-label text-[14px] font-semibold shadow-xl hover:brightness-110 tabular-nums"
              >
                Place Order • ₹{cartSummary.totalPrice}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
