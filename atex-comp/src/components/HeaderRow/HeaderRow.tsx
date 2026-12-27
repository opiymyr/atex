import { Fragment, type ReactNode } from 'react';
import { Checkbox } from '../Checkbox/Checkbox';
import { Cell } from '../Cell/Cell';
import { Popover } from '../Popover/Popover';
import { FilterIcon } from '../icons/icons';
import { titles, widths } from '../columns';
import type { ColumnKey } from '../columns';
import '../Row/Row.css';

type Props = {
  checked?: boolean;
  onCheck?: (checked: boolean) => void;
  renderFilter?: (key: ColumnKey) => ReactNode;
};

const keys = Object.keys(widths) as ColumnKey[];

export function HeaderRow({ checked, onCheck, renderFilter }: Props) {
  return (
    <div className="row">
      <span className="row_check">
        <Checkbox checked={!!checked} onChange={(e) => onCheck?.(e.target.checked)} />
      </span>
      {keys.map((key) => {
        const menu = renderFilter?.(key);
        const plain = renderFilter !== undefined && !menu;
        const cell = (
          <Cell header noHover={plain} width={widths[key]} icon={plain ? undefined : <FilterIcon />}>
            {titles[key]}
          </Cell>
        );
        if (!menu) return <Fragment key={key}>{cell}</Fragment>;

        const w = widths[key];
        return (
          <Popover
            key={key}
            align={key === 'actions' ? 'right' : 'left'}
            style={w === 'fill' ? { flex: 1, minWidth: 0 } : { width: w, flexShrink: 0 }}
            trigger={({ toggle }) => (
              <div
                role="button"
                tabIndex={0}
                style={{ cursor: 'pointer' }}
                onClick={toggle}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggle();
                  }
                }}
              >
                {cell}
              </div>
            )}
          >
            {menu}
          </Popover>
        );
      })}
    </div>
  );
}