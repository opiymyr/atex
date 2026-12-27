import { useState } from 'react';
import {
  Navigation,
  Theme,
  useTheme,
  Input,
  NewsIcon,
  NotesIcon,
  OrdersIcon,
  DashboardIcon,
  CheckCircleIcon,
  InfoIcon,
  UserIcon,
} from 'atexcomp';
import { ProfileCard } from './ProfileCard';
import './ProfilePage.css';

type Props = {
  onNavigate?: (id: string) => void;
};

type NotifyOption = {
  id: string;
  label: string;
  enabled: boolean;
};

const navItems = [
  { id: 'orders', label: 'Заявки', icon: <OrdersIcon /> },
  { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
  { id: 'news', label: 'Новости', icon: <NewsIcon /> },
  { id: 'notes', label: 'Заметки', icon: <NotesIcon /> },
];

const initialNotifications: NotifyOption[] = [
  { id: 'weekend', label: 'Не уведомлять по выходным', enabled: true },
  { id: 'weekdays', label: 'Не уведомлять в буднии дни', enabled: false },
  { id: 'never', label: 'Не уведомлять', enabled: false },
  { id: 'news', label: 'Уведомлять о новостях', enabled: true },
  { id: 'new-orders', label: 'Уведомлять о новых заявках', enabled: false },
  { id: 'order-actions', label: 'Уведомлять о действиях в заявках', enabled: false },
  { id: 'deadlines', label: 'Уведомлять о дедлайнах в заявках', enabled: true },
];


export function ProfilePage({ onNavigate }: Props) {
  const { theme, setMode } = useTheme();

  const [profile, setProfile] = useState({
    name: 'Анастасия Стрижак',
    role: 'Специалист поддержки',
    contacts: '+1 (234) 567-89-10',
    email: 'Anastsciastr@Gmail.com',
    updated: 'Обновлено 11.11.26',
  });

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    role: '',
  });

    const [errors, setErrors] = useState({
    phone: '',
    email: '',
  });


  const [notifications, setNotifications] = useState<NotifyOption[]>(initialNotifications);

  const toggleNotify = (id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item)),
    );
  };

  const handleSave = () => {
    const phone = form.phone.trim();
    const email = form.email.trim();
    const digitsCount = phone.replace(/\D/g, '').length;

    const nextErrors = {
      phone: !phone
        ? 'Введите номер телефона'
        : digitsCount < 10 || digitsCount > 15 || !/^[\d\s()+-]+$/.test(phone)
          ? 'Некорректный номер телефона (например, +7 999 123-45-67)'
          : '',
      email: !email
        ? 'Введите почту'
        : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
          ? 'Некорректная почта (например, name@mail.ru)'
          : '',
    };

    setErrors(nextErrors);
    if (nextErrors.phone || nextErrors.email) return;

    const fullName = [form.firstName.trim(), form.lastName.trim()].filter(Boolean).join(' ');
    setProfile((prev) => ({
      ...prev,
      name: fullName || prev.name,
      role: form.role.trim() || prev.role,
      contacts: phone,
      email,
    }));
  };


  return (
    <div className="profile">
      <div
        className="profile_nav"
        onClick={(e) => {
        const text = (e.target as HTMLElement).closest('button, a, [role="button"]')?.textContent?.trim();
        if (text === 'Заявки') onNavigate?.('orders');
        if (text === 'Новости') onNavigate?.('news');
        if (text === 'Заметки') onNavigate?.('notes');
        if (text === 'Dashboard') onNavigate?.('dashboard');
        }}
      >
        <Navigation items={navItems} />
      </div>

      <div className="profile_top">
        <Theme value={theme} onChange={setMode} />
        <div className="profile_top-actions">
          <button
            type="button"
            className="profile_icon-btn profile_icon-btn--active"
            aria-label="Профиль"
            onClick={() => onNavigate?.('profile')}
          >
            <UserIcon />
          </button>
        </div>
      </div>

      <div className="profile_body">
        <div className="profile_left">
          <h1 className="profile_title">Мой профиль</h1>

          <ProfileCard
            name={profile.name}
            role={profile.role}
            contacts={profile.contacts}
            email={profile.email}
            updated={profile.updated}
          />


          <h2 className="profile_heading">Уведомления</h2>

          <div className="profile_notify">
            {notifications.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`profile_notify-item${item.enabled ? ' profile_notify-item--active' : ''}`}
                onClick={() => toggleNotify(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="profile_right">
          <div className="profile_fields">
            <div className="profile_group">
              <Input
                width="100%"
                placeholder="Имя"
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              />
              <Input
                width="100%"
                placeholder="Фамилия"
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              />
            </div>

           <div className="profile_group">
              <Input
                width="100%"
                placeholder="Номер телефона"
                value={form.phone}
                onChange={(e) => {
                  setForm({ ...form, phone: e.target.value });
                  if (errors.phone) setErrors({ ...errors, phone: '' });
                }}
              />
              {errors.phone && <span className="profile_error">{errors.phone}</span>}

              <Input
                width="100%"
                placeholder="Почта"
                value={form.email}
                onChange={(e) => {
                  setForm({ ...form, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
              />
              {errors.email && <span className="profile_error">{errors.email}</span>}
            </div>
            <div className="profile_group">
              <Input
                width="100%"
                placeholder="Должность"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              />
            </div>
          </div>
            

          <button type="button" className="profile_save" onClick={handleSave}>
            <CheckCircleIcon />
            Сохранить
          </button>

          <div className="profile_footer">
            <button
              type="button"
              className="profile_back"
              onClick={() => onNavigate?.('orders')}
            >
              <InfoIcon />
              Вернуться к работе
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
