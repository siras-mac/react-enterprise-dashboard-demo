export type Role = 'Admin' | 'Manager' | 'Agent';

export interface User {
  name: string;
  email: string;
  role: Role;
}

export interface Agent {
  id: string;
  code: string;
  name: string;
  region: string;
  status: 'Active' | 'Inactive';
  policiesSold: number;
  premiumYtd: number;
}

export interface Kpi {
  label: string;
  value: string;
  delta: number; // percentage change vs. previous period
}

export interface SalesPoint {
  month: string;
  premium: number;
  policies: number;
}

export interface ProductSlice {
  product: string;
  value: number;
}

export interface DashboardSummary {
  kpis: Kpi[];
  sales: SalesPoint[];
  products: ProductSlice[];
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  level: 'info' | 'success' | 'warning';
  read: boolean;
  createdAt: string;
}
