import type { ReactNode } from 'react';
import { SearchInput } from '../SearchInput/SearchInput';
import { TabItem } from '../TabItem/TabItem';
import { InfoBar } from '../InfoBar/InfoBar';
import type { StatusVariant } from '../Status/Status';
import { CalendarIcon, ChevronRightIcon, NewsIcon, NotesIcon } from '../icons/icons';
import '../Search/Search.css';

export type SearchCategory = 'tasks' | 'news' | 'notes';

export type SearchResult = {
  id: string;
  category?: SearchCategory;
  status: string;
  variant: StatusVariant;
  icon?: ReactNode;
  boxed?: boolean;
  title?: string;
  text: ReactNode;
  updated?: string;
};

type Props = {
  query?: string;
  onQueryChange?: (query: string) => void;
  category?: SearchCategory | null;
  onCategoryChange?: (category: SearchCategory | null) => void;
  found: number;
  results: SearchResult[];
};

export function Search({ query, onQueryChange, category = null, onCategoryChange, found, results }: Props) {
  const toggle = (cat: SearchCategory) => {
    onCategoryChange?.(category === cat ? null : cat);
  };

  return (
    <div className="search">
      <SearchInput value={query} onChange={onQueryChange} />
      <span className="search_found">Найдено {found} результатов:</span>

      <div className="search_tabs">
        <TabItem icon={<CalendarIcon />} selected={category === 'tasks'} onClick={() => toggle('tasks')}>
          Задачи
        </TabItem>
        <TabItem icon={<NewsIcon />} selected={category === 'news'} onClick={() => toggle('news')}>
          Новости
        </TabItem>
        <TabItem icon={<NotesIcon />} selected={category === 'notes'} onClick={() => toggle('notes')}>
          Заметки
        </TabItem>
        <TabItem selected={false} onClick={() => onCategoryChange?.(null)}>
          Другое
          <ChevronRightIcon />
        </TabItem>
      </div>

      {results.map((r) => (
        <div key={r.id} className="search_result">
          <InfoBar status={r.status} variant={r.variant} icon={r.icon} />
          {r.boxed ? (
            <div className="search_box">{r.text}</div>
          ) : (
            <div className="search_text">
              {r.title && <div className="search_title">{r.title}</div>}
              {r.text}
            </div>
          )}
          {r.updated && <span className="search_updated">{r.updated}</span>}
        </div>
      ))}

      <div className="search_tabs search_more">
        <TabItem selected={false} onClick={() => onCategoryChange?.(null)}>
          Открыть все
          <ChevronRightIcon />
        </TabItem>
      </div>
    </div>
  );
}