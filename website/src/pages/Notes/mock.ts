import type { SearchResult, StatusVariant } from 'atexcomp';

export type NoteCardItem = {
  id: string;
  orderId: string;
  user: string;
  orderDescription: string;
  status: string;
  variant: StatusVariant;
  text: string;
};

export const initialNotes: NoteCardItem[] = [
  {
    id: 'note-1',
    orderId: '2',
    user: 'Лера',
    orderDescription: 'Подключить срм систему к моему пк',
    status: 'Готова',
    variant: 'green',
    text: 'Предупредить что срм запустят с Пн',
  },
  {
    id: 'note-2',
    orderId: '4',
    user: 'Георгий',
    orderDescription: 'Проверить просроченные обращения',
    status: 'Срочно',
    variant: 'red',
    text: 'Напомнить Георгию снять запрос с повтора',
  },
  {
    id: 'note-3',
    orderId: '3',
    user: 'Дарья',
    orderDescription: 'Проверить заявку №1024',
    status: 'В работе',
    variant: 'orange',
    text: 'Написать о возникших ошибках в заявке',
  },
  {
    id: 'note-4',
    orderId: '6',
    user: 'Поль',
    orderDescription: 'Установите программное обеспечение в фин. отделе',
    status: 'Срочно',
    variant: 'red',
    text: 'Сообщить о маленькой цене за услугу и найти нужное программное обеспечение.',
  },
  {
    id: 'note-5',
    orderId: '10',
    user: 'Педро',
    orderDescription: 'Снять видео на тему корпоративных собраний',
    status: 'Новая',
    variant: 'blue',
    text: 'Предупредить о не корректности запроса',
  },
  {
    id: 'note-6',
    orderId: '5',
    user: 'Жанна',
    orderDescription: 'Назначте дату для отчетности',
    status: 'Ожидает ответа',
    variant: 'purple',
    text: 'Поговорить с руководством в Пт насчет даты для отчетов',
  },
  {
    id: 'note-7',
    orderId: '7',
    user: 'Алексей',
    orderDescription: 'Сообщите о смене темы, когда будет готова передайте в работу',
    status: 'Ожидает ответа',
    variant: 'purple',
    text: 'Сообщить о этапах выполнения тем. Сообщить после отпуска',
  },
  {
    id: 'note-8',
    orderId: '8',
    user: 'Лера',
    orderDescription: 'Послать письмо',
    status: 'Готова',
    variant: 'green',
    text: 'Сообщить об ответном письме',
  },
];

export const initialSearchResults: (Omit<SearchResult, 'text'> & { text: string })[] = [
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
    text: 'Сообщаем, что в ночь с пятницы на субботу, 15–16 июня 2026 года, на нашей платформе пройдут плановые технические работы.',
    updated: 'Обновлено 15.06.26',
  },
];
