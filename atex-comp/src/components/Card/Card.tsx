import type { ReactNode } from 'react';
import { Status } from '../Status/Status';
import type { StatusVariant } from '../Status/Status';
import { CompactRow } from '../CompactRow/CompactRow';
import { ListItem } from '../ListItem/ListItem';
import { EditIcon, UserIcon } from '../icons/icons';
import './Card.css';

type ActionsProps = {
  primaryLabel?: string;
  secondaryLabel?: string;
  secondaryIcon?: ReactNode;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
};

function Actions({
  primaryLabel = 'Кнопка',
  secondaryLabel = 'Кнопка',
  secondaryIcon = <EditIcon />,
  onPrimaryClick,
  onSecondaryClick,
}: ActionsProps) {
  return (
    <div className="card_actions">
      <button type="button" className="card_button card_button-primary" onClick={onPrimaryClick}>
        <EditIcon />
        {primaryLabel}
      </button>
      <button type="button" className="card_button" onClick={onSecondaryClick}>
        {secondaryIcon}
        {secondaryLabel}
      </button>
    </div>
  );
}

function Line({ label, children }: { label: string; children: ReactNode }) {
  return (
    <p className="card_line">
      <span className="card_label">{label}:</span> {children}
    </p>
  );
}

type EntityProps = {
  status: string;
  variant?: StatusVariant;
  name: string;
  task: string;
  contacts: string;
  updated: string;
};

export function EntityCard({ status, variant, name, task, contacts, updated }: EntityProps) {
  return (
    <div className="card card-entity">
      <Status variant={variant}>{status}</Status>
      <div className="card_user">
        <span className="card_avatar">
          <UserIcon />
        </span>
        <span className="card_title">{name}</span>
      </div>
      <Line label="Задача">{task}</Line>
      <Line label="Контакты">{contacts}</Line>
      <span className="card_updated">{updated}</span>
      <Actions />
    </div>
  );
}

type ProjectProps = {
  title: string;
  result: string;
  updated: string;
};

export function ProjectCard({ title, result, updated }: ProjectProps) {
  return (
    <div className="card card-project">
      <span className="card_title">{title}</span>
      <Line label="Результаты">{result}</Line>
      <span className="card_updated">{updated}</span>
      <Actions />
    </div>
  );
}

type ClientProps = ActionsProps & {
  status: string;
  variant?: StatusVariant;
  user?: string;
  description?: string;
  name: string;
  text: string;
  note?: ReactNode;
};

export function ClientCard({
  status,
  variant,
  user = '',
  description = '',
  name,
  text,
  note,
  ...actions
}: ClientProps) {
  return (
    <div className="card card-client">
      {note ?? <CompactRow status={status} variant={variant} user={user} description={description} />}
      <ListItem title={name} text={text} />
      <Actions {...actions} />
    </div>
  );
}