import { Dropdown, Input } from 'atexcomp';
import type { ColumnKey } from 'atexcomp';
import { AMOUNTS, DESCRIPTIONS, STATUSES, formatAmount } from './types';
import type { OrderStatus } from './types';
import { ActionsMenu } from './ActionsMenu';
import type { Filters } from './filters';

export function renderFilterMenu(
  key: ColumnKey,
  filters: Filters,
  change: (patch: Partial<Filters>) => void,
) {
  switch (key) {
    case 'status':
      return (
        <Dropdown
          hideIcons
          items={STATUSES.map((s) => ({ id: s, label: s }))}
          value={filters.status ?? null}
          onSelect={(id) => change({ status: id === filters.status ? undefined : (id as OrderStatus) })}
        />
      );
    case 'description':
      return (
        <Dropdown
          hideIcons
          items={DESCRIPTIONS.map((d) => ({ id: d, label: d }))}
          value={filters.description ?? null}
          onSelect={(id) => change({ description: id === filters.description ? undefined : id })}
        />
      );
    case 'amount':
      return (
        <Dropdown
          hideIcons
          items={AMOUNTS.map((a) => ({ id: String(a), label: formatAmount(a) }))}
          value={filters.amount !== undefined ? String(filters.amount) : null}
          onSelect={(id) => change({ amount: Number(id) === filters.amount ? undefined : Number(id) })}
          footer={
            <Input
              type="number"
              placeholder="Свой вариант"
              width="100%"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const v = e.currentTarget.value;
                  change({ amount: v === '' ? undefined : Number(v) });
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
          onChange={change}
        />
      );
    default:
      return null;
  }
}