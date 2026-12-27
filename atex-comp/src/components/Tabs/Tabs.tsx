import { useState, type ReactNode } from 'react';
import { TabItem } from '../TabItem/TabItem';
import '../Tabs/Tabs.css';

type Props = {
  tabs: { id: string; label: string; icon?: ReactNode }[];
  onChange?: (id: string) => void;
};

export function Tabs({ tabs, onChange }: Props) {
  const [active, setActive] = useState(tabs[0]?.id);

  const pick = (id: string) => {
    setActive(id);
    onChange?.(id);
  };

  return (
    <div className="tabs" role="tablist">
      {tabs.map((t) => (
        <TabItem key={t.id} icon={t.icon} selected={t.id === active} onClick={() => pick(t.id)}>
          {t.label}
        </TabItem>
      ))}
    </div>
  );
}