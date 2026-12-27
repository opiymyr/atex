import { UserIcon } from 'atexcomp';
import './ProfileCard.css';

type Props = {
  name: string;
  role: string;
  contacts: string;
  email: string;
  updated: string;
};

export function ProfileCard({ name, role, contacts, email, updated }: Props) {
  return (
    <div className="profile-card">
      <div className="profile-card_user">
        <span className="profile-card_avatar">
          <UserIcon />
        </span>
        <span className="profile-card_name">{name}</span>
      </div>

      <div className="profile-card_lines">
        <p className="profile-card_line">
          <span className="profile-card_label">Должность:</span> {role}
        </p>
        <p className="profile-card_line">
          <span className="profile-card_label">Контакты:</span> {contacts}
        </p>
        <p className="profile-card_line">
          <span className="profile-card_label">Почта:</span> {email}
        </p>
      </div>

      <span className="profile-card_updated">{updated}</span>
    </div>
  );
}