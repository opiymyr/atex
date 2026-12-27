import { useState } from 'react';
import {
  Theme,
  useTheme,
  Search,
  List,
  ListItem,
  Pagination,
  CompactRow,
  InfoIcon,
  UserIcon,
} from 'atexcomp';
import type { SearchCategory } from 'atexcomp';
import { PageNav } from '../../shared/PageHeader';
import type { AppSearchItem } from '../../App';
import { recentActions, myTasks } from '../Orders/mock';
import { statusVariant } from '../Orders/types';
import type { Order, OrderStatus } from '../Orders/types';
import { getDetails } from '../OrdersClient/data';
import { StatTile, DashboardOrderCard } from './DashboardCards';
import './DashboardPage.css';

const ACTIONS_PAGE_SIZE = 4;

type Props = {
  orders: Order[];
  onNavigate?: (id: string) => void;
  onOpenOrder?: (id: string) => void;
  searchItems?: AppSearchItem[];
};

const categories: { status: OrderStatus; label: string }[] = [
  { status: 'Новая', label: 'Новые заявки' },
  { status: 'В работе', label: 'В работе' },
  { status: 'Ожидает ответа', label: 'Ожидает ответа' },
  { status: 'Готова', label: 'Закрытые сегодня' },
  { status: 'Срочно', label: 'Просроченные' },
];

export function DashboardPage({ orders, onNavigate, onOpenOrder, searchItems = [] }: Props) {
  const { theme, setMode } = useTheme();

  const [query, setQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState<SearchCategory | null>(null);
  const [pages, setPages] = useState<Record<string, number>>({});
  const [actionsPage, setActionsPage] = useState(1);

  const q = query.trim().toLowerCase();
  const found = searchItems.filter(
    (r) =>
      (!searchCategory || r.category === searchCategory) &&
      (!q || r.text.toLowerCase().includes(q) || r.title?.toLowerCase().includes(q)),
  );

  const actionsPages = Math.max(1, Math.ceil(recentActions.length / ACTIONS_PAGE_SIZE));
  const actionsSlice = recentActions.slice(
    (actionsPage - 1) * ACTIONS_PAGE_SIZE,
    actionsPage * ACTIONS_PAGE_SIZE,
  );

  return (
    <div className="dashboard">
      <PageNav page="dashboard" onNavigate={onNavigate} />

      <aside
          className="dashboard_side"
          onClick={(e) => {
            const text = (e.target as HTMLElement).closest('button, a, [role="button"]')?.textContent?.trim();
            if (text === 'Открыть все') onNavigate?.('news');
          }}
        >
        <Search
          query={query}
          onQueryChange={setQuery}
          category={searchCategory}
          onCategoryChange={setSearchCategory}
          found={found.length}
          results={found}
        />
      </aside>

      <div className="dashboard_top">
        <Theme value={theme} onChange={setMode} />
        <button
          type="button"
          className="dashboard_icon-btn"
          aria-label="Профиль"
          onClick={() => onNavigate?.('profile')}
        >
          <UserIcon />
        </button>
      </div>

      <main className="dashboard_grid">
        {categories.map((c) => {
          const list = orders.filter((o) => o.status === c.status);
          const total = list.length;
          const page = Math.min(pages[c.status] ?? 1, Math.max(total, 1));
          const order = list[page - 1];

          return (
            <div key={c.status} className="dashboard_col">
              <StatTile tone={statusVariant[c.status]} count={total} label={c.label} />

              {order ? (
                <>
                  <DashboardOrderCard
                    status={order.status}
                    variant={statusVariant[order.status]}
                    name={order.user}
                    task={getDetails(order).task}
                    phone={getDetails(order).phone}
                    onOpen={() => onOpenOrder?.(order.id)}
                  />
                  <div className="dashboard_pagination">
                    <Pagination
                      compact
                      page={page}
                      total={total}
                      onChange={(p) => setPages((prev) => ({ ...prev, [c.status]: p }))}
                    />
                  </div>
                </>
              ) : (
                <p className="dashboard_empty">Нет заявок в этом статусе</p>
              )}
            </div>
          );
        })}
      </main>

      <section className="dashboard_bottom">
        <div>
          <h2 className="dashboard_heading">Последние действия</h2>
          <List
            width={534}
            footer={<Pagination page={actionsPage} total={actionsPages} onChange={setActionsPage} />}
          >
            {actionsSlice.map((a) => (
              <ListItem key={a.id} title={a.name} text={a.text} />
            ))}
          </List>
        </div>

        <div>
          <h2 className="dashboard_heading">Мои задачи</h2>
          <List width={310} footer={<Pagination compact page={1} total={1} onChange={() => {}} />}>
            {myTasks.map((t) => (
              <CompactRow key={t.id} status={t.status} variant={t.variant} user={t.text} />
            ))}
          </List>
        </div>

        <button type="button" className="dashboard_back" onClick={() => onNavigate?.('orders')}>
          <InfoIcon />
          Вернуться к работе
        </button>
      </section>
    </div>
  );
}