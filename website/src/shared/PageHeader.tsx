import {
  Theme,
  useTheme,
  NavigationItem,
  NewsIcon,
  NotesIcon,
  OrdersIcon,
  DashboardIcon,
  UserIcon,
} from 'atexcomp';
import './PageHeader.css';

export type PageId = 'orders' | 'dashboard' | 'news' | 'notes';

const navItems = [
  { id: 'orders', label: 'Заявки', icon: <OrdersIcon /> },
  { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
  { id: 'news', label: 'Новости', icon: <NewsIcon /> },
  { id: 'notes', label: 'Заметки', icon: <NotesIcon /> },
];

export function PageNav({ page, onNavigate }: { page: PageId; onNavigate?: (id: string) => void }) {
  return (
    <div className="page-nav">
      <nav className="navigation">
        {navItems.map((it) => (
          <NavigationItem
            key={it.id}
            icon={it.icon}
            selected={it.id === page}
            onClick={() => onNavigate?.(it.id)}
          >
            {it.label}
          </NavigationItem>
        ))}
      </nav>
    </div>
  );
}

export function PageTools({ onNavigate }: { onNavigate?: (id: string) => void }) {
  const { theme, setMode } = useTheme();

  return (
    <div className="page-tools">
      <Theme value={theme} onChange={setMode} />
      <div className="page-tools_actions">
        <button
          type="button"
          className="page-tools_btn"
          aria-label="Профиль"
          onClick={() => onNavigate?.('profile')}
        >
          <UserIcon />
        </button>
      </div>
    </div>
  );
}
