import type { SearchResult } from 'atexcomp';

export type NewsItem = {
  id: string;
  title: string;
  text: string[];
  updated: string;
};

export const newsList: NewsItem[] = [
  {
    id: 'n1',
    title: 'Плановые технические работы:',
    text: [
      'Сообщаем, что в ночь с пятницы на субботу, 15–16 июня 2026 года, на нашей платформе пройдут плановые технические работы.',
      'Приносим извинения за временные неудобства.',
    ],
    updated: 'Обновлено 15.11.26',
  },
  {
    id: 'n2',
    title: 'Плановые технические работы:',
    text: [
      '16 этаж временно закрыт на ремонт. Отдел дизайна перешел в фин отдел.',
      'Внимание! Это временные меры. После ремонта все вернут на свои места.',
    ],
    updated: 'Обновлено 10.11.26',
  },
];

export const searchResults: (Omit<SearchResult, 'text'> & { text: string })[] = [
  {
    id: 's1',
    category: 'tasks',
    status: 'Ожидает',
    variant: 'orange',
    boxed: true,
    text: 'Создать разработку Дизайн системы за июнь',
  },
  {
    id: 's2',
    category: 'notes',
    status: 'Выполнено 29.06.25',
    variant: 'green',
    text: 'Создать 5 заявок Марии до конца июня.',
  },
  {
    id: 's3',
    category: 'news',
    status: 'Новости',
    variant: 'blue',
    title: 'Плановые технические работы:',
    text: 'Сообщаем, что в ночь с пятницы на субботу, 15–16 июня 2026 года, на нашей платформе пройдут плановые технические работы. Приносим извинения за временные неудобства.',
    updated: 'Обновлено 15.11.26',
  },
];
