import { useEffect, useMemo, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import {
  Navigation,
  Theme,
  useTheme,
  Search,
  Tabs,
  Table,
  Pagination,
  NewsIcon,
  NotesIcon,
  OrdersIcon,
  DashboardIcon,
  EditIcon,
  CalendarIcon,
  InfoIcon,
  UserIcon,
} from 'atexcomp';
import type { SearchCategory } from 'atexcomp';
import { CURRENT_MANAGER, orders as mockOrders } from '../Orders/mock';
import { formatAmount, statusVariant } from '../Orders/types';
import type { Order } from '../Orders/types';
import { applyFilters, applyTab } from '../Orders/filters';
import type { Filters, TabId } from '../Orders/filters';
import { renderFilterMenu } from '../Orders/renderFilter';
import { BellIcon, FileDownloadIcon } from '../../shared/icons';
import type { AppSearchItem } from '../../App';
import { initialNotes, initialSearchResults } from './mock';
import type { NoteCardItem } from './mock';
import { NoteCard } from './NoteCard';
import './NotesPage.css';

type Props = {
  onNavigate?: (id: string) => void;
  searchItems?: AppSearchItem[];
  onAddSearchItem?: (item: AppSearchItem) => void;
  orders?: Order[];
};

const PAGE_SIZE = 11; 
const NOTES_PAGE_SIZE = 8; 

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

export function NotesPage({
  onNavigate,
  searchItems = initialSearchResults,
  onAddSearchItem,
  orders = mockOrders,
}: Props) {
  const { theme, setMode } = useTheme();

  const [tab, setTab] = useState<TabId>('all');
  const [filters, setFilters] = useState<Filters>({});
  const [page, setPage] = useState(1);

  const [query, setQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState<SearchCategory | null>(null);

  const [notes, setNotes] = useState<NoteCardItem[]>(initialNotes);
  const [notesPage, setNotesPage] = useState(1);

  const navRef = useRef<HTMLDivElement>(null);
  const tableWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = navRef.current?.querySelectorAll('button, a, [role="button"], div');
    items?.forEach((el) => {
      if (el.textContent === 'Заметки') {
        (el as HTMLElement).click();
      }
    });
  }, []);

  const changeFilters = (patch: Partial<Filters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };

  const changeTab = (id: string) => {
    setTab(id as TabId);
    setPage(1);
  };

  const filtered = useMemo(
    () => applyFilters(applyTab(orders, tab, CURRENT_MANAGER), filters),
    [orders, tab, filters],
  );
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageOrders = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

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


  const handleTableClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('input, label, button, .dropdown, .table_footer')) return;

    const rowEl = target.closest('.row');
    const dataRows = tableWrapRef.current?.querySelectorAll('.table > div:not(.table_footer) .row');
    if (!rowEl || !dataRows) return;

    const order = pageOrders[Array.from(dataRows).indexOf(rowEl)];
    if (!order) return;
    if (notes.some((n) => n.orderId === order.id)) return;

    const newNote: NoteCardItem = {
      id: `note-${Date.now()}`,
      orderId: order.id,
      user: order.user,
      orderDescription: order.description,
      status: order.status,
      variant: statusVariant[order.status],
      text: '',
    };

    setNotes((prev) => [newNote, ...prev]);
    setNotesPage(1);
  };

  const handleNoteTextChange = (id: string, text: string) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, text } : n)));
  };

  const handleCancelNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const handleSaveNote = (note: NoteCardItem) => {
    const text = note.text.trim();
    if (!text) return;

    onAddSearchItem?.({
      id: `search-${note.id}`,
      category: 'notes',
      status: `${note.user} • ${note.status}`,
      variant: note.variant,
      text,
    });
    handleCancelNote(note.id);
  };

  const notesPages = Math.max(1, Math.ceil(notes.length / NOTES_PAGE_SIZE));
  const currentNotesPage = Math.min(notesPage, notesPages);
  const visibleNotes = notes.slice(
    (currentNotesPage - 1) * NOTES_PAGE_SIZE,
    currentNotesPage * NOTES_PAGE_SIZE,
  );

  const q = query.trim().toLowerCase();
  const found = searchItems.filter(
    (r) =>
      (!searchCategory || r.category === searchCategory) &&
      (!q || r.text.toLowerCase().includes(q) || r.title?.toLowerCase().includes(q)),
  );

  return (
    <div className="notes">
      <div
        ref={navRef}
        className="notes_nav"
        onClick={(e) => {
          const text = (e.target as HTMLElement).closest('button, a, [role="button"], div')?.textContent;
          if (text?.includes('Заявки') && !text.includes('Заметки')) onNavigate?.('orders');
          if (text?.includes('Новости') && !text.includes('Заметки')) onNavigate?.('news');
          if (text?.includes('Dashboard') && !text.includes('Заметки')) onNavigate?.('dashboard');
        }}
      >
        <Navigation items={navItems} />
      </div>

      <aside
        className="notes_side"
        onClick={(e) => {
          const text = (e.target as HTMLElement).closest('button, a, [role="button"], div')?.textContent;
          if (text?.includes('Открыть все') && !text.includes('Найдено')) onNavigate?.('news');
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

      <main className="notes_main">
        <div className="notes_top">
          <Theme value={theme} onChange={setMode} />
          <div className="notes_top-actions">
            <button
              type="button"
              className="notes_icon-btn"
              aria-label="Профиль"
              onClick={() => onNavigate?.('profile')}
            >
              <UserIcon />
            </button>
          </div>
        </div>

        <div className="notes_banner">
          <InfoIcon />
          <span>Выберите заявку, на которой хотите оставить заметку</span>
        </div>

        <h1 className="notes_title">Заявки</h1>
        <Tabs tabs={tabs} onChange={changeTab} />

        <div className="notes_table" ref={tableWrapRef} onClick={handleTableClick}>
          <Table
            items={items}
            page={page}
            pages={pages}
            onPageChange={setPage}
            renderFilter={(key) => renderFilterMenu(key, filters, changeFilters)}
          />
        </div>
      </main>

      <section className="notes_bottom">
        <h2 className="notes_heading">Заметки</h2>

        <div className="notes_grid">
          {visibleNotes.map((note) => (
            <NoteCard
              key={note.id}
              status={note.status}
              variant={note.variant}
              note={note.text}
              onNoteChange={(text) => handleNoteTextChange(note.id, text)}
              name={note.user}
              text={note.orderDescription}
              onSave={() => handleSaveNote(note)}
              onCancel={() => handleCancelNote(note.id)}
            />
          ))}
        </div>

        <div className="notes_pagination">
          <Pagination page={currentNotesPage} total={notesPages} onChange={setNotesPage} />
        </div>
      </section>
    </div>
  );
}