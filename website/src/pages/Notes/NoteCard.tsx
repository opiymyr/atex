import { useLayoutEffect, useRef } from 'react';
import { Status, ListItem, Button, EditIcon } from 'atexcomp';
import type { StatusVariant } from 'atexcomp';
import './NoteCard.css';

type Props = {
  status: string;
  variant: StatusVariant;
  note: string;
  onNoteChange: (text: string) => void;
  name: string;
  text: string;
  onSave: () => void;
  onCancel: () => void;
};

export function NoteCard({ status, variant, note, onNoteChange, name, text, onSave, onCancel }: Props) {
  const fieldRef = useRef<HTMLTextAreaElement>(null);

  useLayoutEffect(() => {
    const el = fieldRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [note]);

  return (
    <div className="note-card">
      <div className="note-card_top">
        <Status variant={variant}>{status}</Status>
        <textarea
          ref={fieldRef}
          className="note-card_field"
          rows={1}
          placeholder="Напишите текст заметки..."
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
        />
      </div>

      <ListItem title={name} text={text} />

      <div className="note-card_actions">
        <Button icon={<EditIcon />} disabled={!note.trim()} onClick={onSave}>
          Сохранить
        </Button>
        <button type="button" className="note-card_cancel" onClick={onCancel}>
          Отмена
        </button>
      </div>
    </div>
  );
}