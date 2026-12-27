import type { ReactNode } from 'react';
import './Cell.css';

type Props = {
  width?: number | 'fill';
  header?: boolean;
  loading?: boolean;
  noHover?: boolean;
  icon?: ReactNode;
  children?: ReactNode;
};

export function Cell({ width, header, loading, noHover, icon, children }: Props) {
  const style = width === 'fill' ? { flex: 1, minWidth: 0 } : { width: width ?? 158, flexShrink: 0 };
  const cls = ['cell', header && 'cell-header', loading && 'cell-loading', noHover && 'cell-static']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cls} style={style}>
      {!loading && children && <span className="cell_text">{children}</span>}
      {!loading && icon && <span className="cell_icon">{icon}</span>}
    </div>
  );
}