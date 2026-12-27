import type { SearchResult } from 'atexcomp';
import type { Order } from './types';

export const CURRENT_MANAGER = 'Полина';

export const orders: Order[] = [
  { id: '1', user: 'Павел', manager: 'Полина', status: 'Новая', description: 'Тех отдел', amount: 200, deadline: '2026-11-15', hasFiles: true, notifications: true },
  { id: '2', user: 'Лера', manager: 'Алексей', status: 'Готова', description: 'Дизайн', amount: 450, hasFiles: false, notifications: false },
  { id: '3', user: 'Дарья', manager: 'Полина', status: 'В работе', description: 'Маркетинг', amount: 400, deadline: '2026-11-20', hasFiles: true, notifications: false },
  { id: '4', user: 'Георгий', manager: 'Мария', status: 'Срочно', description: 'Фин. отдел', amount: 500, deadline: '2026-11-13', hasFiles: false, notifications: true },
  { id: '5', user: 'Жанна', manager: 'Полина', status: 'Ожидает ответа', description: 'Дизайн', amount: 800, hasFiles: true, notifications: false },
  { id: '6', user: 'Поль', manager: 'Алексей', status: 'Срочно', description: 'Тех отдел', amount: 700, deadline: '2026-11-15', hasFiles: false, notifications: false },
  { id: '7', user: 'Алексей', manager: 'Полина', status: 'Ожидает ответа', description: 'Маркетинг', amount: 500, hasFiles: false, notifications: true },
  { id: '8', user: 'Лера', manager: 'Мария', status: 'В работе', description: 'Фин. отдел', amount: 200, hasFiles: true, notifications: false },
  { id: '9', user: 'Джо', manager: 'Полина', status: 'Готова', description: 'Тех отдел', amount: 600, hasFiles: false, notifications: false },
  { id: '10', user: 'Педро', manager: 'Алексей', status: 'Новая', description: 'Дизайн', amount: 700, deadline: '2026-11-18', hasFiles: true, notifications: true },
  { id: '11', user: 'Жанна', manager: 'Мария', status: 'Ожидает ответа', description: 'Маркетинг', amount: 900, hasFiles: false, notifications: false },
  { id: '12', user: 'Мария', manager: 'Полина', status: 'Новая', description: 'Тех отдел', amount: 300, hasFiles: true, notifications: false },
  { id: '13', user: 'Иван', manager: 'Алексей', status: 'Срочно', description: 'Дизайн', amount: 400, deadline: '2026-11-14', hasFiles: false, notifications: true },
  { id: '14', user: 'Ольга', manager: 'Мария', status: 'Готова', description: 'Фин. отдел', amount: 300, hasFiles: true, notifications: false },
];


export const searchResults: (Omit<SearchResult, 'text'> & { text: string })[] = [
  { id: 's1', category: 'tasks', status: 'Ожидает', variant: 'orange', boxed: true, text: 'Создать разработку Дизайн системы за июнь' },
  { id: 's2', category: 'notes', status: 'Выполнено 29.06.25', variant: 'green', text: 'Создать 5 заявок Марии до конца июня.' },
  {
    id: 's3',
    category: 'news',
    status: 'Новости',
    variant: 'blue',
    title: 'Плановые технические работы:',
    text: 'Сообщаем, что в ночь с пятницы на субботу пройдут плановые технические работы.',
    updated: 'Обновлено 15.06.26',
  },
];


export const recentActions = [
  { id: 'a1', name: 'Елизавета Тарасова', text: 'Создана новая заявка' },
  { id: 'a2', name: 'Сергей Гурелёв', text: 'Изменён статус обращения' },
  { id: 'a3', name: 'Виталий Кутасевич', text: 'Назначен новый исполнитель' },
  { id: 'a4', name: 'Анастасия Холодная', text: 'Добавлен комментарий' },
  { id: 'a5', name: 'Павел Орлов', text: 'Закрыта заявка' },
  { id: 'a6', name: 'Мария Белова', text: 'Добавлен файл' },
];

export const myTasks = [
  { id: 't1', status: 'В работе', variant: 'orange' as const, text: 'Проверить заявку №1024' },
  { id: 't2', status: 'Срочно', variant: 'red' as const, text: 'Проверить просроченные обращения' },
  { id: 't3', status: 'В работе', variant: 'orange' as const, text: 'Ответить на обращение клиента' },
];

export const overdueTasks = [
  { id: 'o1', status: 'Срочно', variant: 'red' as const, text: 'Проверить заявку №1024' },
  { id: 'o2', status: 'Срочно', variant: 'red' as const, text: 'Проверить просроченные обращения' },
  { id: 'o3', status: 'Срочно', variant: 'red' as const, text: 'Ответить на обращение клиента' },
];