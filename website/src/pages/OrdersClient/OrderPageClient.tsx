import { useEffect, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import {
  Search,
  Textarea,
  List,
  ListItem,
  Pagination,
  CompactRow,
  Dropdown,
  SecondaryButton,
  Alert,
  CalendarIcon,
  Modal,
  EditIcon,
} from 'atexcomp';
import type { SearchCategory } from 'atexcomp';
import { PageNav, PageTools } from '../../shared/PageHeader';
import type { AppSearchItem } from '../../App';
import { CURRENT_MANAGER } from '../Orders/mock';
import { STATUSES, statusVariant } from '../Orders/types';
import type { Order, OrderStatus } from '../Orders/types';
import { OrderInfoCard, ProjectOverviewCard } from './OrderCards';
import { executors, formatDeadline, getDetails } from './data';
import './OrderPageClient.css';

const EXECUTORS_PAGE_SIZE = 4;
const MANAGER_LIST_PAGE_SIZE = 3; 
const ALERT_TIME = 5000; 

type Props = {
  orderId: string;
  orders: Order[];
  onOrdersChange: Dispatch<SetStateAction<Order[]>>;
  onNavigate?: (id: string) => void;
  searchItems?: AppSearchItem[];
  onSendComment?: (orderId: string, text: string) => void;
};

export function OrderPage({
  orderId,
  orders,
  onOrdersChange,
  onNavigate,
  searchItems = [],
  onSendComment,
}: Props) {
  const order = orders.find((o) => o.id === orderId);

  const [query, setQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState<SearchCategory | null>(null);
  const [comment, setComment] = useState('');
  const [executorId, setExecutorId] = useState(executors[0].id);
  const [executorsPage, setExecutorsPage] = useState(1);
  const [managerPage, setManagerPage] = useState(1);
  const [alert, setAlert] = useState<{ id: number; text: string } | null>(null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!alert) return;
    const timer = setTimeout(() => setAlert(null), ALERT_TIME);
    return () => clearTimeout(timer);
  }, [alert]);

  const q = query.trim().toLowerCase();
  const found = searchItems.filter(
    (r) =>
      (!searchCategory || r.category === searchCategory) &&
      (!q || r.text.toLowerCase().includes(q) || r.title?.toLowerCase().includes(q)),
  );

  if (!order) {
    return (
      <div className="order">
        <PageNav page="orders" onNavigate={onNavigate} />
        <div className="order_main">
          <h1 className="order_title">Заявка не найдена</h1>
          <button type="button" className="order_btn" onClick={() => onNavigate?.('orders')}>
            Вернуться к заявкам
          </button>
        </div>
      </div>
    );
  }

  const details = getDetails(order);

  const managerOrders = orders.filter((o) => o.manager === CURRENT_MANAGER);
  const managerPages = Math.max(1, Math.ceil(managerOrders.length / MANAGER_LIST_PAGE_SIZE));
  const managerShown = managerOrders.slice(
    (Math.min(managerPage, managerPages) - 1) * MANAGER_LIST_PAGE_SIZE,
    Math.min(managerPage, managerPages) * MANAGER_LIST_PAGE_SIZE,
  );

  const executorsPages = Math.max(1, Math.ceil(executors.length / EXECUTORS_PAGE_SIZE));
  const executorsShown = executors.slice(
    (executorsPage - 1) * EXECUTORS_PAGE_SIZE,
    executorsPage * EXECUTORS_PAGE_SIZE,
  );
  const executor = executors.find((e) => e.id === executorId) ?? executors[0];
  const alreadyAssigned = order.manager === executor.name;

  const changeOrder = (patch: Partial<Order>) =>
    onOrdersChange((prev) => prev.map((o) => (o.id === order.id ? { ...o, ...patch } : o)));

  const transfer = () => {
    if (alreadyAssigned) return;
    changeOrder({ manager: executor.name });
    setAlert((prev) => ({ id: (prev?.id ?? 0) + 1, text: `Вы передали заявку ${executor.dative}.` }));
  };

  const result = order.result ?? details.result;

  const startEdit = () => {
    setDraft(result);
    setEditing(true);
  };
  const cancelEdit = () => {
    setEditing(false);
    setConfirming(false);
  };
  const askSave = () => {
    if (draft.trim() === result.trim()) return cancelEdit(); 
    setConfirming(true);
  };
  const saveEdit = () => {
    changeOrder({ result: draft.trim() });
    cancelEdit();
  };

  const sendComment = () => {
    const text = comment.trim();
    if (!text) return;
    onSendComment?.(order.id, text);
    setComment('');
  };

  return (
    <div className="order">
      <PageNav page="orders" onNavigate={onNavigate} />

      <aside className="order_side">
        <Search
          query={query}
          onQueryChange={setQuery}
          category={searchCategory}
          onCategoryChange={setSearchCategory}
          found={found.length}
          results={found}
        />
      </aside>

      <div className="order_top">
        <PageTools onNavigate={onNavigate} />
      </div>

      <main className="order_main">
        <h1 className="order_title">Карточка заявки</h1>

        <div className="order_cards">
          <OrderInfoCard
            status={order.status}
            variant={statusVariant[order.status]}
            name={order.user}
            task={details.task}
            phone={details.phone}
            email={details.email}
          />
          <ProjectOverviewCard
            result={result}
            editing={editing}
            draft={draft}
            onDraftChange={setDraft}
            onEdit={startEdit}
            onSave={askSave}
            onCancel={cancelEdit}
          />
        </div>

        <h2 className="order_heading">Добавить примечание</h2>
        <Textarea
          width="100%"
          height={190}
          placeholder="Введите текст..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button type="button" className="order_btn order_btn--small" disabled={!comment.trim()} onClick={sendComment}>
          Отправить
        </button>

        <div className="order_bottom">
          <h2 className="order_heading">Передать другому исполнителю</h2>
          <h2 className="order_heading">Статус</h2>

          <List
            width="100%"
            footer={<Pagination page={executorsPage} total={executorsPages} onChange={setExecutorsPage} />}
          >
            {executorsShown.map((e) => (
              <div key={e.id} className={e.id === executor.id ? 'order_executor order_executor--selected' : 'order_executor'}>
                <ListItem title={e.name} text={e.role} onClick={() => setExecutorId(e.id)} />
              </div>
            ))}
          </List>

          <div className="order_status">
            <Dropdown
              hideIcons
              items={STATUSES.map((s) => ({ id: s, label: s }))}
              value={order.status}
              onSelect={(id) => changeOrder({ status: id as OrderStatus })}
            />
            <span className="order_deadline">
              <CalendarIcon />
              {order.deadline ? `Дедлайн ${formatDeadline(order.deadline)}` : 'Дедлайн не указан'}
            </span>
          </div>

          <div className="order_transfer">
            <SecondaryButton variant="white" disabled={alreadyAssigned} onClick={transfer}>
              Передать {executor.dative}
            </SecondaryButton>
          </div>
        </div>

        <div className="order_finish">
          <SecondaryButton
            variant="white"
            disabled={order.status === 'Готова'}
            onClick={() => changeOrder({ status: 'Готова' })}
          >
            Завершить
          </SecondaryButton>
        </div>
      </main>

      <aside className="order_aside">
        <List
          width={310}
          footer={
            <Pagination
              compact
              page={Math.min(managerPage, managerPages)}
              total={managerPages}
              onChange={setManagerPage}
            />
          }
        >
          {managerShown.map((o) => (
            <CompactRow
              key={o.id}
              status={o.status}
              variant={statusVariant[o.status]}
              user={o.user}
              description={getDetails(o).task}
            />
          ))}
        </List>
      </aside>

      {confirming && (
        <div className="order_confirm">
          <Modal
            title="Сохранить изменения?"
            actions={[
              { label: 'Отмена', icon: null, variant: 'soft', onClick: () => setConfirming(false) },
              { label: 'Сохранить', icon: <EditIcon />, variant: 'primary', onClick: saveEdit },
            ]}
          >
            Вы внесли изменения в <span className="order_confirm-name">проекте «{order.user}»</span>. Хотите
            сохранить их?
          </Modal>
        </div>
      )}

      {alert && (
        <div className="order_alert">
          <Alert
            key={alert.id}
            variant="success"
            title="Центр решений"
            text={alert.text}
            onClose={() => setAlert(null)}
          />
        </div>
      )}
    </div>
  );
}