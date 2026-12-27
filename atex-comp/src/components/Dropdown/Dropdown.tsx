import { useState, type ReactNode } from 'react';
import { DropdownItem } from '../DropdownItem/DropdownItem';
import './Dropdown.css';

type MenuItem = {
  id: string;
  label: string;
  disabled?: boolean;
  error?: boolean;
};

type Props = {
  items: MenuItem[];
  value?: string | null;
  onSelect?: (id: string) => void;
  hideIcons?: boolean;
  footer?: ReactNode;
};

function Menu({ items, value, onSelect, hideIcons, footer, role }: Props & { role: string }) {
  const [inner, setInner] = useState<string | null | undefined>(items[0]?.id);
  const current = value === undefined ? inner : value;

  return (
    <div className="dropdown" role={role}>
      {items.map((it) => (
        <DropdownItem
          key={it.id}
          disabled={it.disabled}
          error={it.error}
          hideIcon={hideIcons}
          selected={it.id === current}
          onClick={() => {
            setInner(it.id);
            onSelect?.(it.id);
          }}
        >
          {it.label}
        </DropdownItem>
      ))}
      {footer}
    </div>
  );
}

export const Dropdown = (props: Props) => <Menu {...props} role="listbox" />;
export const ContextMenu = (props: Props) => <Menu {...props} role="menu" />;