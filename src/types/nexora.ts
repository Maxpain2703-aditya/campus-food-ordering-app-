export type StudentTab = 'home' | 'food' | 'map' | 'water' | 'profile';
export type SubView = 'none' | 'rush-mode' | 'qr-pickup';
export type OpsView = 'canteen' | 'facilities';
export type AppMode = 'student' | 'ops';

export type FoodCategory = 'All Items' | 'Quick Bites' | 'Rolls' | 'Fried Rice' | 'Drinks';

export type StockStatus = 'In Stock' | 'Low' | 'Paused';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  prepMinutes: number;
  rating: number;
  canteen: string;
  category: Exclude<FoodCategory, 'All Items'>;
  description: string;
  image: string;
  stockStatus: StockStatus;
  stockLeft?: number;
  featured?: boolean;
  spotlight?: boolean;
  quickGrab?: boolean;
}

export interface CartItem {
  menuItemId: string;
  quantity: number;
}

export type OrderStatus = 'Preparing' | 'Packed' | 'Ready' | 'Collected';

export interface OrderTimelineStep {
  label: 'Confirmed' | 'Preparing' | 'Packed' | 'Ready for Pickup' | 'Collected';
  time: string;
  completed: boolean;
  current?: boolean;
}

export interface CampusOrder {
  id: string; // e.g. "#NX-408"
  items: { name: string; quantity: number; price: number }[];
  canteen: string;
  pickupPoint: string;
  etaMinutes: number;
  status: OrderStatus;
  pin: string;
  isRushMode?: boolean;
  scheduledFor?: string;
  createdAt: string;
  timeline: {
    confirmedAt: string;
    preparingAt?: string;
    packedAt?: string;
    readyAt?: string;
    collectedAt?: string;
  };
}

export interface CampusNode {
  id: string;
  name: string;
  shortName: string;
  subtitle?: string;
  walkMinutes?: number;
  canteensCount: number;
  dispensersCount: number;
  servicesSummary: string;
  status: 'active' | 'future';
  nodeType: 'hub' | 'food' | 'hydration' | 'future';
  cx: number;
  cy: number;
  labelX?: number;
  labelY?: number;
}

export interface FloorRoom {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  highlight?: boolean;
}

export interface WaterFloorMap {
  floor: 'G' | '1' | '2' | '3';
  dispenserTitle: string;
  landmark: string;
  walkMinutes: number;
  routeMeters: number;
  tempLabel: string;
  tempStatus: 'Operational' | 'Maintenance';
  directions: string;
  filterHealth: number;
  rooms: FloorRoom[];
  youPos: { x: number; y: number };
  dispenserPos: { x: number; y: number };
  routePath: string;
}

export interface BuildingWaterData {
  id: string;
  name: string;
  shortName: string;
  defaultFloor: 'G' | '1' | '2' | '3';
  alternateTitle: string;
  alternateMeta: string;
  alternateStatus: 'Active' | 'Busy' | 'Maintenance';
  floors: Record<'G' | '1' | '2' | '3', WaterFloorMap>;
}

export interface DispenserTelemetryRow {
  id: string;
  building: string;
  floor: string;
  landmark: string;
  temp: string;
  filterHealth: number;
  status: 'Operational' | 'Maintenance';
}

export interface StudentWaterReport {
  id: string;
  location: string;
  description: string;
  status: 'Queued' | 'In Progress' | 'Resolved';
  assignedTech?: string;
  reportedAt: string;
}

export interface MaintenanceLogEntry {
  id: string;
  location: string;
  action: string;
  technician: string;
  timestamp: string;
}
