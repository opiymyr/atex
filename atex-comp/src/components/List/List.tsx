import type { ReactNode } from 'react';
import './List.css';

type Props = {
  children: ReactNode;
  footer?: ReactNode;
  width?: number | string;
};

export function List({ children, footer, width }: Props) {
  return (
    <div className="list" style={width !== undefined ? { width } : undefined}>
      {children}
      {footer && <div className="list_footer">{footer}</div>}
    </div>
  );
}