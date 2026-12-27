import { Status, Button, EditIcon, UserIcon } from 'atexcomp';
import type { StatusVariant } from 'atexcomp';

type TileProps = {
  tone: StatusVariant;
  count: number;
  label: string;
};

export function StatTile({ tone, count, label }: TileProps) {
  return (
    <div className={`stat-tile stat-tile--${tone}`}>
      <span className="stat-tile_count">{count}</span>
      <span className="stat-tile_label">{label}</span>
    </div>
  );
}

type CardProps = {
  status: string;
  variant: StatusVariant;
  name: string;
  task: string;
  phone: string;
  onOpen: () => void;
};

export function DashboardOrderCard({ status, variant, name, task, phone, onOpen }: CardProps) {
  return (
    <div className="dash-card">
      <Status variant={variant}>{status}</Status>
      <div className="dash-card_user">
        <span className="dash-card_avatar">
          <UserIcon />
        </span>
        <span className="dash-card_name">{name}</span>
      </div>
      <p className="dash-card_line">
        <span className="dash-card_label">Задача:</span> {task}
      </p>
      <p className="dash-card_line">
        <span className="dash-card_label">Контакты:</span> {phone}
      </p>
      <span className="dash-card_updated">Обновлено сегодня</span>
      <Button icon={<EditIcon />} onClick={onOpen}>
        Перейти к заявке
      </Button>
    </div>
  );
}