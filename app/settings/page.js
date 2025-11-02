"use client";
import TopBar from "../../components/TopBar";
import BottomNav from "../../components/BottomNav";
import { useEffect, useState } from "react";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [daily, setDaily] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('nova.bank.settings');
      if (raw) {
        const s = JSON.parse(raw);
        setNotifications(!!s.notifications);
        setDaily(!!s.dailySummary);
      }
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem('nova.bank.settings', JSON.stringify({ notifications, dailySummary: daily }));
  }, [notifications, daily]);

  return (
    <div className="col" style={{ gap: 16 }}>
      <TopBar title="Settings" />

      <div className="card col" style={{ gap: 12 }}>
        <div className="spread">
          <div>Push notifications</div>
          <input type="checkbox" checked={notifications} onChange={e=>setNotifications(e.target.checked)} />
        </div>
        <div className="spread">
          <div>Daily balance summary</div>
          <input type="checkbox" checked={daily} onChange={e=>setDaily(e.target.checked)} />
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
