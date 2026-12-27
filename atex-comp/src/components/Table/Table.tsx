import { useState, type ReactNode } from 'react';
import { HeaderRow } from '../HeaderRow/HeaderRow';
import { Row } from '../Row/Row';
import { Pagination } from '../Pagination/Pagination';
import type { StatusVariant } from '../Status/Status';
import type { ColumnKey } from '../columns';
import '../Table/Table.css';

export type Item = {
  id: string;
  user: string;
  status: string;
  variant?: StatusVariant;
  description: string;
  amount: string;
  actions?: ReactNode;
};

type Props = {
  items: Item[];
  page: number;
  pages: number;
  onPageChange: (page: number) => void;
  renderFilter?: (key: ColumnKey) => ReactNode;
};

const variants = ['blue', 'green', 'orange', 'red', 'purple'] as const;

export function Table({ items, page, pages, onPageChange, renderFilter }: Props) {
  const [selected, setSelected] = useState<string[]>([]);

  const select = (id: string, on: boolean) =>
    setSelected((s) => (on ? [...s, id] : s.filter((x) => x !== id)));

  return (
    <div className="table">
      <HeaderRow
        checked={items.length > 0 && selected.length === items.length}
        onCheck={(on) => setSelected(on ? items.map((i) => i.id) : [])}
        renderFilter={renderFilter}
      />

      <div>
          {items.map((it, i) => (
          <Row
            key={it.id}
            user={it.user}
            status={it.status}
            variant={it.variant ?? variants[i % variants.length]}
            description={it.description}
            amount={it.amount}
            actions={it.actions}
            selected={selected.includes(it.id)}
            onSelect={(on) => select(it.id, on)}
          />
        ))}
      </div>

      <div className="table_footer">
        <Pagination page={page} total={pages} onChange={onPageChange} />
      </div>
    </div>
  );
}