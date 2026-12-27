import { Input, Switch } from 'atexcomp';
import type { Filters } from './filters';

type Props = {
  deadline?: string;
  onlyFiles?: boolean;
  onlyNotifications?: boolean;
  onChange: (patch: Partial<Filters>) => void;
};

export function ActionsMenu({ deadline, onlyFiles, onlyNotifications, onChange }: Props) {
  return (
    <div className="actions-menu">
      <Input
        type="date"
        aria-label="Дедлайн"
        value={deadline ?? ''}
        onChange={(e) => onChange({ deadline: e.target.value || undefined })}
      />
      <button
        type="button"
        className={onlyFiles ? 'actions-menu_item actions-menu_item--on' : 'actions-menu_item'}
        onClick={() => onChange({ onlyFiles: !onlyFiles })}
      >
        Файлы
      </button>
      <Switch
        label="Уведомления"
        checked={!!onlyNotifications}
        onChange={(e) => onChange({ onlyNotifications: e.target.checked })}
      />
    </div>
  );
}