import { useMemo, useRef, useState } from 'react';
import {
  Navigation,
  Theme,
  useTheme,
  Search,
  Tabs,
  Table,
  Dropdown,
  Input,
  List,
  ListItem,
  CompactRow,
  Pagination,
  NewsIcon,
  NotesIcon,
  OrdersIcon,
  DashboardIcon,
  EditIcon,
  CalendarIcon,
  CheckCircleIcon,
  InfoIcon,
  UserIcon,
} from 'atexcomp';
import type { ColumnKey, SearchCategory } from 'atexcomp';
import { CURRENT_MANAGER, orders as defaultOrders, searchResults, recentActions, myTasks, overdueTasks } from './mock';
import { AMOUNTS, DESCRIPTIONS, STATUSES, formatAmount, statusVariant } from './types';
import type { Order, OrderStatus } from './types';
import { applyFilters, applyTab, hasActiveFilters } from './filters';
import type { Filters, TabId } from './filters';
import { ActionsMenu } from './ActionsMenu';
import type { AppSearchItem } from '../../App';
import './OrdersPage.css';

type Props = {
  onNavigate?: (id: string) => void;
  searchItems?: AppSearchItem[];
  orders?: Order[];
  onOrdersChange?: (orders: Order[]) => void;
  onOpenOrder?: (id: string) => void;
};

const PAGE_SIZE = 11;
const ACTIONS_PAGE_SIZE = 4;

const navItems = [
  { id: 'orders', label: 'Заявки', icon: <OrdersIcon /> },
  { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
  { id: 'news', label: 'Новости', icon: <NewsIcon /> },
  { id: 'notes', label: 'Заметки', icon: <NotesIcon /> },
];

const tabs = [
  { id: 'all', label: 'Все заявки', icon: <EditIcon /> },
  { id: 'mine', label: 'Мои заявки' },
  { id: 'new', label: 'Новые заявки' },
  { id: 'priority', label: 'Приоритетные заявки' },
];

const FileDownloadIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M7.5 9.16699V14.167L9.16667 12.5003" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
    <path d="M7.50004 14.1667L5.83337 12.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
    <path d="M18.3333 8.33366V12.5003C18.3333 16.667 16.6666 18.3337 12.5 18.3337H7.49996C3.33329 18.3337 1.66663 16.667 1.66663 12.5003V7.50033C1.66663 3.33366 3.33329 1.66699 7.49996 1.66699H11.6666" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
    <path d="M18.3333 8.33366H15C12.5 8.33366 11.6666 7.50033 11.6666 5.00033V1.66699L18.3333 8.33366Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
  </svg>
);

const BellIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 5.36621V8.14121" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" stroke="currentColor" />
    <path d="M10.0167 1.66699C6.95004 1.66699 4.4667 4.15033 4.4667 7.21699V8.96699C4.4667 9.53366 4.23337 10.3837 3.9417 10.867L2.88337 12.6337C2.23337 13.7253 2.68337 14.942 3.88337 15.342C7.8667 16.667 12.175 16.667 16.1584 15.342C17.2834 14.967 17.7667 13.6503 17.1584 12.6337L16.1 10.867C15.8084 10.3837 15.575 9.52533 15.575 8.96699V7.21699C15.5667 4.16699 13.0667 1.66699 10.0167 1.66699Z" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" stroke="currentColor" />
    <path d="M12.775 15.6836C12.775 17.2086 11.525 18.4586 9.99998 18.4586C9.24164 18.4586 8.54164 18.1419 8.04164 17.6419C7.54164 17.1419 7.22498 16.4419 7.22498 15.6836" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" stroke="currentColor" />
  </svg>
);

export function OrdersPage({
  onNavigate,
  searchItems = searchResults,
  orders: ordersProp,
  onOrdersChange,
  onOpenOrder,
}: Props) {
  const { theme, setMode } = useTheme();

  const [ownOrders, setOwnOrders] = useState<Order[]>(defaultOrders);
  const ordersList = ordersProp ?? ownOrders;
  const updateOrders = (updater: (prev: Order[]) => Order[]) => {
    const next = updater(ordersList);
    if (onOrdersChange) onOrdersChange(next);
    else setOwnOrders(next);
  };

  const [tab, setTab] = useState<TabId>('all');
  const [filters, setFilters] = useState<Filters>({});
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState<SearchCategory | null>(null);
  const [actionsPage, setActionsPage] = useState(1);
  const [tableKey, setTableKey] = useState(0);

  const mainRef = useRef<HTMLElement>(null);

  const changeFilters = (patch: Partial<Filters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };

  const changeTab = (id: string) => {
    setTab(id as TabId);
    setPage(1);
    setTableKey((k) => k + 1);
  };

  const filtered = useMemo(
    () => applyFilters(applyTab(ordersList, tab, CURRENT_MANAGER), filters),
    [ordersList, tab, filters],
  );
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageOrders = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const getSelectedOrderIds = () => {
    const rows = mainRef.current?.querySelectorAll('.table > div:not(.table_footer) .row');
    if (!rows) return [];
    const ids: string[] = [];
    rows.forEach((row, index) => {
      const checkbox = row.querySelector('input[type="checkbox"]') as HTMLInputElement | null;
      if (checkbox?.checked && pageOrders[index]) {
        ids.push(pageOrders[index].id);
      }
    });
    return ids;
  };

  const handleTakeInWork = () => {
    const selectedIds = getSelectedOrderIds();
    if (selectedIds.length === 0) return;

    updateOrders((prev) =>
      prev.map((o) =>
        selectedIds.includes(o.id) ? { ...o, status: 'В работе', manager: CURRENT_MANAGER } : o,
      ),
    );
    setTab('mine');
    setPage(1);
    setTableKey((k) => k + 1);

    const tabButtons = mainRef.current?.querySelectorAll('.tabs [role="tab"]');
    const mineIndex = tabs.findIndex((t) => t.id === 'mine');
    if (tabButtons && mineIndex >= 0) {
      (tabButtons[mineIndex] as HTMLElement).click();
    }
  };

  const handleComplete = () => {
    const selectedIds = getSelectedOrderIds();
    if (selectedIds.length === 0) return;

    updateOrders((prev) => prev.filter((o) => !selectedIds.includes(o.id)));
    setTableKey((k) => k + 1);
  };

  const handleTableClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (
      target.closest(
        'input, label, button, .checkbox, [class*="checkbox"], .cell:first-child, .dropdown, .table_footer',
      )
    ) {
      return;
    }

    const rowEl = target.closest('.row');
    if (!rowEl) return;

    const rows = mainRef.current?.querySelectorAll('.table > div:not(.table_footer) .row');
    if (!rows) return;

    const index = Array.from(rows).indexOf(rowEl);
    const clickedOrder = pageOrders[index];
    if (clickedOrder) onOpenOrder?.(clickedOrder.id);
  };


  const items = pageOrders.map((o) => ({
    id: o.id,
    user: o.user,
    status: o.status,
    variant: statusVariant[o.status],
    description: o.description,
    amount: formatAmount(o.amount),
    actions: (
      <>
        <CalendarIcon />
        <FileDownloadIcon />
        <BellIcon />
      </>
    ),
  }));

  const renderFilter = (key: ColumnKey) => {
    switch (key) {
      case 'status':
        return (
          <Dropdown
            hideIcons
            items={STATUSES.map((s) => ({ id: s, label: s }))}
            value={filters.status ?? null}
            onSelect={(id) =>
              changeFilters({ status: id === filters.status ? undefined : (id as OrderStatus) })
            }
          />
        );
      case 'description':
        return (
          <Dropdown
            hideIcons
            items={DESCRIPTIONS.map((d) => ({ id: d, label: d }))}
            value={filters.description ?? null}
            onSelect={(id) => changeFilters({ description: id === filters.description ? undefined : id })}
          />
        );
      case 'amount':
        return (
          <Dropdown
            hideIcons
            items={AMOUNTS.map((a) => ({ id: String(a), label: formatAmount(a) }))}
            value={filters.amount !== undefined ? String(filters.amount) : null}
            onSelect={(id) =>
              changeFilters({ amount: Number(id) === filters.amount ? undefined : Number(id) })
            }
            footer={
              <Input
                type="number"
                placeholder="Свой вариант"
                width="100%"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const v = e.currentTarget.value;
                    changeFilters({ amount: v === '' ? undefined : Number(v) });
                  }
                }}
              />
            }
          />
        );
      case 'actions':
        return (
          <ActionsMenu
            deadline={filters.deadline}
            onlyFiles={filters.onlyFiles}
            onlyNotifications={filters.onlyNotifications}
            onChange={changeFilters}
          />
        );
      default:
        return null;
    }
  };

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
    <div className="orders">
      <div
        className="orders_nav"
        onClick={(e) => {
          const text = (e.target as HTMLElement).closest('button, a, [role="button"], div')?.textContent;
          if (text?.includes('Новости') && !text.includes('Заявки')) onNavigate?.('news');
          if (text?.includes('Заметки') && !text.includes('Заявки')) onNavigate?.('notes');
          if (text?.includes('Dashboard') && !text.includes('Заявки')) onNavigate?.('dashboard');
        }}
      >
        <Navigation items={navItems} />
      </div>

      <aside
        className="orders_side"
        onClick={(e) => {
          const text = (e.target as HTMLElement).closest('button, a, [role="button"], div')?.textContent;
          if (text?.includes('Открыть все') && !text.includes('Найдено')) {
            onNavigate?.('news');
          }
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

      <main className="orders_main" ref={mainRef}>
        <div className="orders_top">
          <Theme value={theme} onChange={setMode} />
          <div className="orders_top-actions">
            <button
              type="button"
              className="orders_icon-btn"
              aria-label="Профиль"
              onClick={() => onNavigate?.('profile')}
            >
              <UserIcon />
            </button>
          </div>
        </div>

        <h1 className="orders_title">Заявки</h1>
        <Tabs tabs={tabs} onChange={changeTab} />

        {hasActiveFilters(filters) && (
          <button
            type="button"
            className="orders_reset"
            onClick={() =>
              changeFilters({
                status: undefined,
                description: undefined,
                amount: undefined,
                deadline: undefined,
                onlyFiles: undefined,
                onlyNotifications: undefined,
              })
            }
          >
            Сбросить фильтры
          </button>
        )}

        <div className="orders_table" onClick={handleTableClick}>
          <Table
            key={tableKey}
            items={items}
            page={page}
            pages={pages}
            onPageChange={setPage}
            renderFilter={renderFilter}
          />
        </div>

        <div className="orders_actions">
          <button type="button" className="orders_btn orders_btn--work" onClick={handleTakeInWork}>
            <CheckCircleIcon />
            Взять в работу
          </button>

          <button type="button" className="orders_btn" onClick={handleComplete}>
            <InfoIcon />
            Завершить
          </button>
        </div>
      </main>

      <section className="orders_bottom">
        <div>
          <h2 className="orders_heading">Последние действия</h2>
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
          <h2 className="orders_heading">Мои задачи</h2>
          <List width={310} footer={<Pagination compact page={1} total={1} onChange={() => {}} />}>
            {myTasks.map((t) => (
              <CompactRow key={t.id} status={t.status} variant={t.variant} user={t.text} />
            ))}
          </List>
        </div>

        <div>
          <h2 className="orders_heading">Просроченные</h2>
          <List width={310} footer={<Pagination compact page={1} total={1} onChange={() => {}} />}>
            {overdueTasks.map((t) => (
              <CompactRow key={t.id} status={t.status} variant={t.variant} user={t.text} />
            ))}
          </List>
        </div>
      </section>
    </div>
  );
}
