import type { ReactNode } from 'react';
import { Status, Button, EditIcon, UserIcon } from 'atexcomp';
import type { StatusVariant } from 'atexcomp';

function Line({ label, children }: { label: string; children: ReactNode }) {
  return (
    <p className="info-card_line">
      <span className="info-card_label">{label}:</span> {children}
    </p>
  );
}

type OrderInfoProps = {
  status: string;
  variant: StatusVariant;
  name: string;
  task: string;
  phone: string;
  email: string;
};

export function OrderInfoCard({ status, variant, name, task, phone, email }: OrderInfoProps) {
  return (
    <div className="info-card">
      <Status variant={variant}>{status}</Status>
      <div className="info-card_user">
        <span className="info-card_avatar">
          <UserIcon />
        </span>
        <span className="info-card_title">{name}</span>
      </div>
      <Line label="Задача">{task}</Line>
      <Line label="Контакты">{phone}</Line>
      <Line label="Почта">{email}</Line>
      <span className="info-card_updated">Обновлено сегодня</span>
    </div>
  );
}

type ProjectProps = {
  result: string;
  editing: boolean;
  draft: string;
  onDraftChange: (text: string) => void;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
};

export function ProjectOverviewCard({
  result,
  editing,
  draft,
  onDraftChange,
  onEdit,
  onSave,
  onCancel,
}: ProjectProps) {
  return (
    <div className="info-card info-card--project">
      <span className="info-card_title">Обзор проекта</span>

      {editing ? (
        <textarea
          className="info-card_field"
          aria-label="Результаты"
          rows={3}
          value={draft}
          onChange={(e) => onDraftChange(e.target.value)}
          autoFocus
        />
      ) : (
        <Line label="Результаты">{result}</Line>
      )}

      <span className="info-card_updated">Обновлено сегодня</span>

      {editing ? (
        <div className="info-card_actions">
          <Button icon={<EditIcon />} disabled={!draft.trim()} onClick={onSave}>
            Сохранить
          </Button>
          <button type="button" className="info-card_cancel" onClick={onCancel}>
            Отмена
          </button>
        </div>
      ) : (
        <Button icon={<EditIcon />} onClick={onEdit}>
          Изменить
        </Button>
      )}
    </div>
  );
}