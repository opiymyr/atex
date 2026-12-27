import { useEffect, useRef, useState } from 'react';
import {
  Navigation,
  Theme,
  useTheme,
  Search,
  NewsIcon,
  NotesIcon,
  OrdersIcon,
  DashboardIcon,
  InfoIcon,
  UserIcon,
} from 'atexcomp';
import type { SearchCategory } from 'atexcomp';
import { newsList, searchResults } from './mock';
import './NewsPage.css';
import type { AppSearchItem } from '../../App'

type Props = {
  onNavigate?: (id: string) => void;
  searchItems?: AppSearchItem[];
};

const navItems = [
  { id: 'orders', label: 'Заявки', icon: <OrdersIcon /> },
  { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
  { id: 'news', label: 'Новости', icon: <NewsIcon /> },
  { id: 'notes', label: 'Заметки', icon: <NotesIcon /> },
];


export function NewsPage({ onNavigate, searchItems = searchResults }: Props) {
  const { theme, setMode } = useTheme();

  const [query, setQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState<SearchCategory | null>(null);

  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = navRef.current?.querySelectorAll('button, a, [role="button"], div');
    items?.forEach((el) => {
      if (el.textContent === 'Новости') {
        (el as HTMLElement).click();
      }
    });
  }, []);

  const q = query.trim().toLowerCase();
  const found = searchItems.filter(
    (r) =>
      (!searchCategory || r.category === searchCategory) &&
      (!q || r.text.toLowerCase().includes(q) || r.title?.toLowerCase().includes(q)),
  );


  return (
    <div className="news">
      <div
        ref={navRef}
        className="news_nav"
        onClick={(e) => {
          const text = (e.target as HTMLElement).closest('button, a, [role="button"], div')?.textContent;
          if (text?.includes('Заявки') && !text.includes('Новости')) onNavigate?.('orders');
          if (text?.includes('Заметки') && !text.includes('Новости')) onNavigate?.('notes');
          if (text?.includes('Dashboard') && !text.includes('Новости')) onNavigate?.('dashboard');  
        }}
      >
        <Navigation items={navItems} />
      </div>




      <aside className="news_side">
        <Search
          query={query}
          onQueryChange={setQuery}
          category={searchCategory}
          onCategoryChange={setSearchCategory}
          found={found.length}
          results={found}
        />
      </aside>

      <main className="news_main">
        <div className="news_top">
          <Theme value={theme} onChange={setMode} />
          <div className="news_top-actions">
            <button
              type="button"
              className="news_icon-btn"
              aria-label="Профиль"
              onClick={() => onNavigate?.('profile')}
            >
              <UserIcon />
            </button>

          </div>
        </div>

        <div className="news_list">
          {newsList.map((item) => (
            <article key={item.id} className="news_card">
              <h2 className="news_card-title">{item.title}</h2>
              <div className="news_card-text">
                {item.text.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
              <span className="news_card-updated">{item.updated}</span>
            </article>
          ))}
        </div>

        <div className="news_footer">
          <button
            type="button"
            className="news_back"
            onClick={() => onNavigate?.('orders')}
          >
            <InfoIcon />
            Вернуться к работе
          </button>
        </div>
      </main>
    </div>
  );
}
