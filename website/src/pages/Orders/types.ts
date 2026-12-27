import type { StatusVariant } from 'atexcomp';

export type OrderStatus = 'Новая' | 'Готова' | 'В работе' | 'Срочно' | 'Ожидает ответа';

export type Order = {
  id: string;
  user: string;
  manager: string;
  status: OrderStatus;
  description: string;
  amount: number;
  deadline?: string;
  result?: string;
  hasFiles: boolean;
  notifications: boolean;
};

export const STATUSES: OrderStatus[] = ['Новая', 'Готова', 'В работе', 'Срочно', 'Ожидает ответа'];
export const DESCRIPTIONS = ['Тех отдел', 'Дизайн', 'Маркетинг', 'Фин. отдел'];
export const AMOUNTS = Array.of(200, 300, 400, 500);

export const statusVariant: Record<OrderStatus, StatusVariant> = {
  'Новая': 'blue',
  'Готова': 'green',
  'В работе': 'orange',
  'Срочно': 'red',
  'Ожидает ответа': 'purple',
};

export const formatAmount = (n: number) => `${n.toFixed(2)}₽`;

