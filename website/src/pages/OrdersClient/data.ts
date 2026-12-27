import type { Order } from '../Orders/types';

export type OrderDetails = {
  task: string;
  phone: string;
  email: string;
  result: string;
};

export const orderDetails: Record<string, OrderDetails> = {
  '1': { task: 'Настроить доступ к тех. порталу', phone: '+1 (234) 567-89-01', email: 'pavel@mail.com', result: 'Доступ к порталу настроен' },
  '2': { task: 'Обновить макеты для рассылки', phone: '+1 (234) 567-89-02', email: 'lera@mail.com', result: 'Макеты обновлены и отправлены' },
  '3': { task: 'Проверить заявку №1024', phone: '+1 (234) 567-89-03', email: 'darya@mail.com', result: 'Заявка проверена, замечаний нет' },
  '4': { task: 'Согласовать смету с фин. отделом', phone: '+1 (234) 567-89-04', email: 'georgy@mail.com', result: 'Смета ожидает согласования' },
  '5': { task: 'Ответить на обращение клиента', phone: '+1 (234) 567-89-05', email: 'zhanna@mail.com', result: 'Ответ подготовлен' },
  '6': { task: 'Установить программное обеспечение', phone: '+1 (234) 567-89-06', email: 'paul@mail.com', result: 'ПО установлено' },
  '7': { task: 'Сообщить о смене темы', phone: '+1 (234) 567-89-07', email: 'alexey@mail.com', result: 'Клиент уведомлён' },
  '8': { task: 'Подключить впн сервер', phone: '+1 (234) 567-89-08', email: 'lera2@mail.com', result: 'Сервер подключён' },
  '9': { task: 'Подключить срм систему к моему пк', phone: '+1 (234) 567-89-10', email: 'Dhore@mail.com', result: 'Подключили СРМ систему к пк Джо' },
  '10': { task: 'Снять видео на тему корпоративных собраний', phone: '+1 (234) 567-89-10', email: 'pedro@mail.com', result: 'Видео снято' },
  '11': { task: 'Назначить дату для отчётности', phone: '+1 (234) 567-89-11', email: 'zhanna2@mail.com', result: 'Дата назначена' },
  '12': { task: 'Поменять принтер у дизайнеров', phone: '+1 (234) 567-89-12', email: 'maria@mail.com', result: 'Принтер заменён' },
  '13': { task: 'Предупредить о некорректности запроса', phone: '+1 (234) 567-89-13', email: 'ivan@mail.com', result: 'Клиент предупреждён' },
  '14': { task: 'Сообщить об ответном письме', phone: '+1 (234) 567-89-14', email: 'olga@mail.com', result: 'Письмо отправлено' },
};

export function getDetails(order: Order): OrderDetails {
  return (
    orderDetails[order.id] ?? {
      task: order.description,
      phone: '—',
      email: '—',
      result: 'Пока нет результатов',
    }
  );
}

export type Executor = {
  id: string;
  name: string;
  dative: string;
  role: string;
};

export const executors: Executor[] = [
  { id: 'e1', name: 'Алла Чижак', dative: 'Алле Чижак', role: 'Специалист поддержки' },
  { id: 'e2', name: 'Евгений Шишков', dative: 'Евгению Шишкову', role: 'Специалист поддержки' },
  { id: 'e3', name: 'Анастасия Романова', dative: 'Анастасии Романовой', role: 'Специалист поддержки' },
  { id: 'e4', name: 'Максим Кутузов', dative: 'Максиму Кутузову', role: 'Специалист поддержки' },
  { id: 'e5', name: 'Дмитрий Орлов', dative: 'Дмитрию Орлову', role: 'Специалист поддержки' },
  { id: 'e6', name: 'Ирина Власова', dative: 'Ирине Власовой', role: 'Специалист поддержки' },
  { id: 'e7', name: 'Сергей Лебедев', dative: 'Сергею Лебедеву', role: 'Специалист поддержки' },
  { id: 'e8', name: 'Ольга Новикова', dative: 'Ольге Новиковой', role: 'Специалист поддержки' },
];

export function formatDeadline(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y.slice(2)}`;
}