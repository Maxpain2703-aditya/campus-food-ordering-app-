import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_DISPENSER_TELEMETRY,
  INITIAL_MAINTENANCE_LOGS,
  INITIAL_MENU_ITEMS,
  INITIAL_ORDERS,
  INITIAL_WATER_REPORTS,
} from '../data/campusData';
import {
  AppMode,
  CampusOrder,
  CartItem,
  DispenserTelemetryRow,
  MaintenanceLogEntry,
  MenuItem,
  OpsView,
  OrderStatus,
  StockStatus,
  StudentTab,
  StudentWaterReport,
  SubView,
} from '../types/nexora';

interface ToastState {
  id: number;
  message: string;
  tone: 'orange' | 'aqua' | 'success' | 'error';
}

interface NexoraContextValue {
  appMode: AppMode;
  setAppMode: (mode: AppMode) => void;
  studentTab: StudentTab;
  setStudentTab: (tab: StudentTab) => void;
  subView: SubView;
  setSubView: (view: SubView) => void;
  opsView: OpsView;
  setOpsView: (view: OpsView) => void;
  selectedBuildingNode: string;
  setSelectedBuildingNode: (nodeId: string) => void;
  selectedWaterBuilding: string;
  setSelectedWaterBuilding: (buildingId: string) => void;
  selectedWaterFloor: 'G' | '1' | '2' | '3';
  setSelectedWaterFloor: (floor: 'G' | '1' | '2' | '3') => void;
  menuItems: MenuItem[];
  updateMenuStock: (id: string, stockStatus: StockStatus) => void;
  cart: CartItem[];
  addToCart: (menuItemId: string, qty?: number) => void;
  removeFromCart: (menuItemId: string) => void;
  clearCart: () => void;
  orders: CampusOrder[];
  activeOrderId: string;
  setActiveOrderId: (id: string) => void;
  placeCartOrder: (options?: { isRushMode?: boolean; scheduledFor?: string }) => CampusOrder | null;
  activateRushPlanOrder: (includeFood: boolean) => CampusOrder;
  updateOrderStatus: (orderId: string, status: OrderStatus, pickupPoint?: string) => void;
  validateOrderByPin: (pin: string) => { ok: boolean; orderId?: string; message: string };
  dispenserRows: DispenserTelemetryRow[];
  toggleDispenserStatus: (id: string) => void;
  waterReports: StudentWaterReport[];
  submitWaterReport: (location: string, description: string) => void;
  assignTechToReport: (reportId: string, techName?: string) => void;
  resolveWaterReport: (reportId: string) => void;
  maintenanceLogs: MaintenanceLogEntry[];
  dispatchTechnician: (location: string, note: string, techName: string) => void;
  toast: ToastState | null;
  showToast: (message: string, tone?: ToastState['tone']) => void;
  navigateStudent: (tab: StudentTab, sub?: SubView) => void;
  resetDemoState: () => void;
}

const STORAGE_KEY = 'nexora_tiu_campus_state_v1';

const NexoraContext = createContext<NexoraContextValue | undefined>(undefined);

function getCurrentTimeLabel(): string {
  return '10:42 AM';
}

export const NexoraProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [appMode, setAppMode] = useState<AppMode>('student');
  const [studentTab, setStudentTab] = useState<StudentTab>('home');
  const [subView, setSubView] = useState<SubView>('none');
  const [opsView, setOpsView] = useState<OpsView>('canteen');
  const [selectedBuildingNode, setSelectedBuildingNode] = useState<string>('main-campus');
  const [selectedWaterBuilding, setSelectedWaterBuilding] = useState<string>('em-4');
  const [selectedWaterFloor, setSelectedWaterFloor] = useState<'G' | '1' | '2' | '3'>('2');

  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.menuItems)) return parsed.menuItems;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_MENU_ITEMS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.cart)) return parsed.cart;
      }
    } catch {
      // ignore
    }
    return [
      { menuItemId: 'chicken-fried-rice', quantity: 1 },
      { menuItemId: 'cold-coffee', quantity: 1 },
    ];
  });

  const [orders, setOrders] = useState<CampusOrder[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.orders)) return parsed.orders;
      }
    } catch {
      // ignore
    }
    return INITIAL_ORDERS;
  });

  const [activeOrderId, setActiveOrderId] = useState<string>('#NX-408');

  const [dispenserRows, setDispenserRows] = useState<DispenserTelemetryRow[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.dispenserRows)) return parsed.dispenserRows;
      }
    } catch {
      // ignore
    }
    return INITIAL_DISPENSER_TELEMETRY;
  });

  const [waterReports, setWaterReports] = useState<StudentWaterReport[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.waterReports)) return parsed.waterReports;
      }
    } catch {
      // ignore
    }
    return INITIAL_WATER_REPORTS;
  });

  const [maintenanceLogs, setMaintenanceLogs] = useState<MaintenanceLogEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.maintenanceLogs)) return parsed.maintenanceLogs;
      }
    } catch {
      // ignore
    }
    return INITIAL_MAINTENANCE_LOGS;
  });

  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          menuItems,
          cart,
          orders,
          dispenserRows,
          waterReports,
          maintenanceLogs,
        })
      );
    } catch {
      // ignore quota errors
    }
  }, [menuItems, cart, orders, dispenserRows, waterReports, maintenanceLogs]);

  const showToast = (message: string, tone: ToastState['tone'] = 'orange') => {
    const id = Date.now();
    setToast({ id, message, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3200);
  };

  const navigateStudent = (tab: StudentTab, sub: SubView = 'none') => {
    setAppMode('student');
    setStudentTab(tab);
    setSubView(sub);
  };

  const updateMenuStock = (id: string, stockStatus: StockStatus) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              stockStatus,
              stockLeft: stockStatus === 'Low' ? item.stockLeft ?? 6 : undefined,
            }
          : item
      )
    );
    showToast(`Menu item updated to ${stockStatus}`, 'orange');
  };

  const addToCart = (menuItemId: string, qty = 1) => {
    const item = menuItems.find((m) => m.id === menuItemId);
    if (!item || item.stockStatus === 'Paused') {
      showToast('This item is currently paused by the canteen', 'error');
      return;
    }
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItemId === menuItemId);
      if (existing) {
        return prev.map((c) =>
          c.menuItemId === menuItemId ? { ...c, quantity: c.quantity + qty } : c
        );
      }
      return [...prev, { menuItemId, quantity: qty }];
    });
    showToast(`Added ${item.name} to pickup bag`, 'orange');
  };

  const removeFromCart = (menuItemId: string) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.menuItemId === menuItemId ? { ...c, quantity: c.quantity - 1 } : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const placeCartOrder = (options?: { isRushMode?: boolean; scheduledFor?: string }): CampusOrder | null => {
    if (cart.length === 0) return null;
    const resolvedItems = cart
      .map((c) => {
        const m = menuItems.find((x) => x.id === c.menuItemId);
        return m ? { name: m.name, quantity: c.quantity, price: m.price, prep: m.prepMinutes, canteen: m.canteen } : null;
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    if (resolvedItems.length === 0) return null;

    const nextNum = 412 + orders.length - INITIAL_ORDERS.length;
    const newId = `#NX-${nextNum}`;
    const pin = String(1000 + ((nextNum * 73) % 9000));
    const maxPrep = Math.max(...resolvedItems.map((i) => i.prep));
    const slotNum = String(1 + (orders.length % 9)).padStart(2, '0');

    const newOrder: CampusOrder = {
      id: newId,
      items: resolvedItems.map((i) => ({ name: i.name, quantity: i.quantity, price: i.price })),
      canteen: resolvedItems[0].canteen,
      pickupPoint: `Express Shelf ${options?.isRushMode ? 'A' : 'B'} • Slot ${slotNum}`,
      etaMinutes: options?.isRushMode ? Math.min(maxPrep, 5) : maxPrep,
      status: 'Preparing',
      pin,
      isRushMode: options?.isRushMode,
      scheduledFor: options?.scheduledFor,
      createdAt: getCurrentTimeLabel(),
      timeline: {
        confirmedAt: getCurrentTimeLabel(),
        preparingAt: getCurrentTimeLabel(),
      },
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveOrderId(newId);
    setCart([]);
    showToast(`Order ${newId} sent to ${newOrder.canteen}`, 'success');
    return newOrder;
  };

  const activateRushPlanOrder = (includeFood: boolean): CampusOrder => {
    if (!includeFood) {
      setActiveOrderId('#NX-408');
      showToast('Rush Mode route activated • Shelf B + EM-4 Water', 'orange');
      return orders[0];
    }
    const nextNum = 412 + orders.length - INITIAL_ORDERS.length;
    const newId = `#NX-${nextNum}`;
    const pin = String(1000 + ((nextNum * 89) % 9000));
    const newOrder: CampusOrder = {
      id: newId,
      items: [{ name: 'Egg Roll', quantity: 1, price: 50 }],
      canteen: 'Main Campus Canteen',
      pickupPoint: 'Express Shelf B • Slot 02',
      etaMinutes: 5,
      status: 'Preparing',
      pin,
      isRushMode: true,
      createdAt: getCurrentTimeLabel(),
      timeline: {
        confirmedAt: getCurrentTimeLabel(),
        preparingAt: getCurrentTimeLabel(),
      },
    };
    setOrders((prev) => [newOrder, ...prev]);
    setActiveOrderId(newId);
    showToast(`Rush Mode order ${newId} prioritized (5m prep)`, 'orange');
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, pickupPoint?: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const now = getCurrentTimeLabel();
        return {
          ...order,
          status,
          pickupPoint: pickupPoint ?? order.pickupPoint,
          timeline: {
            ...order.timeline,
            packedAt: status === 'Packed' || status === 'Ready' || status === 'Collected' ? order.timeline.packedAt ?? now : order.timeline.packedAt,
            readyAt: status === 'Ready' || status === 'Collected' ? order.timeline.readyAt ?? now : order.timeline.readyAt,
            collectedAt: status === 'Collected' ? now : order.timeline.collectedAt,
          },
        };
      })
    );
    showToast(`${orderId} marked ${status}`, 'success');
  };

  const validateOrderByPin = (pin: string): { ok: boolean; orderId?: string; message: string } => {
    const trimmed = pin.trim();
    const match = orders.find((o) => o.pin === trimmed);
    if (!match) {
      showToast(`No order found for PIN ${trimmed}`, 'error');
      return { ok: false, message: `No active order matches PIN ${trimmed}` };
    }
    if (match.status === 'Collected') {
      showToast(`${match.id} was already collected`, 'aqua');
      return { ok: true, orderId: match.id, message: `${match.id} already collected` };
    }
    updateOrderStatus(match.id, 'Collected');
    return {
      ok: true,
      orderId: match.id,
      message: `Released ${match.id} (${match.pickupPoint})`,
    };
  };

  const toggleDispenserStatus = (id: string) => {
    setDispenserRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              status: row.status === 'Operational' ? 'Maintenance' : 'Operational',
              filterHealth: row.status === 'Maintenance' ? 96 : row.filterHealth,
              temp: row.status === 'Maintenance' ? 'Chilled (11°C)' : 'Ambient',
            }
          : row
      )
    );
    showToast('Dispenser telemetry updated', 'aqua');
  };

  const submitWaterReport = (location: string, description: string) => {
    const newReport: StudentWaterReport = {
      id: `rep-${Date.now()}`,
      location,
      description,
      status: 'Queued',
      reportedAt: 'Just now',
    };
    setWaterReports((prev) => [newReport, ...prev]);
    showToast(`Issue reported for ${location}`, 'aqua');
  };

  const assignTechToReport = (reportId: string, techName = 'R. Das') => {
    const target = waterReports.find((r) => r.id === reportId);
    setWaterReports((prev) =>
      prev.map((r) =>
        r.id === reportId ? { ...r, status: 'In Progress', assignedTech: techName } : r
      )
    );
    if (target) {
      setMaintenanceLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          location: target.location,
          action: `Technician dispatched: ${target.description}`,
          technician: techName,
          timestamp: getCurrentTimeLabel(),
        },
        ...prev,
      ]);
    }
    showToast(`${techName} assigned to ${target?.location ?? 'report'}`, 'aqua');
  };

  const resolveWaterReport = (reportId: string) => {
    const target = waterReports.find((r) => r.id === reportId);
    setWaterReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, status: 'Resolved' } : r))
    );
    if (target) {
      setMaintenanceLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          location: target.location,
          action: `Issue resolved & flow verified`,
          technician: target.assignedTech ?? 'R. Das',
          timestamp: getCurrentTimeLabel(),
        },
        ...prev,
      ]);
    }
    showToast(`Resolved report for ${target?.location ?? 'dispenser'}`, 'success');
  };

  const dispatchTechnician = (location: string, note: string, techName: string) => {
    setMaintenanceLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        location,
        action: note || 'Scheduled chiller & filter inspection',
        technician: techName,
        timestamp: getCurrentTimeLabel(),
      },
      ...prev,
    ]);
    showToast(`${techName} dispatched to ${location}`, 'aqua');
  };

  const resetDemoState = () => {
    localStorage.removeItem(STORAGE_KEY);
    setMenuItems(INITIAL_MENU_ITEMS);
    setCart([
      { menuItemId: 'chicken-fried-rice', quantity: 1 },
      { menuItemId: 'cold-coffee', quantity: 1 },
    ]);
    setOrders(INITIAL_ORDERS);
    setActiveOrderId('#NX-408');
    setDispenserRows(INITIAL_DISPENSER_TELEMETRY);
    setWaterReports(INITIAL_WATER_REPORTS);
    setMaintenanceLogs(INITIAL_MAINTENANCE_LOGS);
    showToast('Campus state reset to defaults', 'aqua');
  };

  return (
    <NexoraContext.Provider
      value={{
        appMode,
        setAppMode,
        studentTab,
        setStudentTab,
        subView,
        setSubView,
        opsView,
        setOpsView,
        selectedBuildingNode,
        setSelectedBuildingNode,
        selectedWaterBuilding,
        setSelectedWaterBuilding,
        selectedWaterFloor,
        setSelectedWaterFloor,
        menuItems,
        updateMenuStock,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        orders,
        activeOrderId,
        setActiveOrderId,
        placeCartOrder,
        activateRushPlanOrder,
        updateOrderStatus,
        validateOrderByPin,
        dispenserRows,
        toggleDispenserStatus,
        waterReports,
        submitWaterReport,
        assignTechToReport,
        resolveWaterReport,
        maintenanceLogs,
        dispatchTechnician,
        toast,
        showToast,
        navigateStudent,
        resetDemoState,
      }}
    >
      {children}
    </NexoraContext.Provider>
  );
};

export function useNexora(): NexoraContextValue {
  const ctx = useContext(NexoraContext);
  if (!ctx) {
    throw new Error('useNexora must be used inside NexoraProvider');
  }
  return ctx;
}
