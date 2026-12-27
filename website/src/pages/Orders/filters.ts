import type { Order, OrderStatus } from './types';

export type Filters = {
  status?: OrderStatus;
  description?: string;
  amount?: number;
  deadline?: string;
  onlyFiles?: boolean;
  onlyNotifications?: boolean;
};

export type TabId = 'all' | 'mine' | 'new' | 'priority';

export const hasActiveFilters = (f: Filters) => Object.values(f).some((v) => v !== undefined && v !== false);

export function applyFilters(orders: Order[], f: Filters): Order[] {
  return orders.filter(
    (o) =>
      (!f.status || o.status === f.status) &&
      (!f.description || o.description === f.description) &&
      (f.amount === undefined || o.amount === f.amount) &&
      (!f.deadline || o.deadline === f.deadline) &&
      (!f.onlyFiles || o.hasFiles) &&
      (!f.onlyNotifications || o.notifications),
  );
}

export function applyTab(orders: Order[], tab: TabId, currentManager: string): Order[] {
  if (tab === 'mine') return orders.filter((o) => o.manager === currentManager);
  if (tab === 'new') return orders.filter((o) => o.status === 'Новая');
  if (tab === 'priority') return orders.filter((o) => o.status === 'Срочно');
  return orders;
}

