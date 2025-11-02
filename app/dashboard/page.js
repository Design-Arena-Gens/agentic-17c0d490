"use client";
import TopBar from "../../components/TopBar";
import BottomNav from "../../components/BottomNav";
import { useBankData } from "../../lib/useBankData";
import { formatCurrency } from "../../lib/data";
import Link from "next/link";

export default function DashboardPage() {
  const { data } = useBankData();
  if (!data) return null;
  const total = data.accounts.reduce((s, a) => s + a.balance, 0);
  const recent = data.transactions.slice(0, 5);
  return (
    <div className="col" style={{ gap: 16 }}>
      <TopBar title={`Hello, ${data.user.name}`} />
      <div className="card col" style={{ gap: 8 }}>
        <div className="muted">Total Balance</div>
        <h1 style={{ fontSize: 32 }}>{formatCurrency(total)}</h1>
        <div className="grid cols-2">
          {data.accounts.map(a => (
            <div key={a.id} className="card col" style={{ gap: 6, background: '#0f1420' }}>
              <div className="muted">{a.name}</div>
              <div style={{ fontWeight: 600 }}>{formatCurrency(a.balance)}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="row" style={{ gap: 10 }}>
        <Link href="/transfers" className="btn" style={{ flex: 1 }}>?? Transfer</Link>
        <Link href="/payments" className="btn secondary" style={{ flex: 1 }}>?? Pay Bill</Link>
      </div>

      <div className="card col" style={{ gap: 10 }}>
        <div className="spread"><h2>Recent Activity</h2><Link className="badge" href="/accounts">View all</Link></div>
        <div className="hr" />
        <ul className="list">
          {recent.map(t => (
            <li key={t.id}>
              <div className="col" style={{ gap: 4 }}>
                <div style={{ fontWeight: 600 }}>{t.description}</div>
                <div className="muted" style={{ fontSize: 12 }}>{new Date(t.date).toLocaleString()}</div>
              </div>
              <div className="mono" style={{ color: t.amount < 0 ? '#ff9aa7' : '#9ee8dd' }}>{t.amount < 0 ? '-' : '+'}{formatCurrency(Math.abs(t.amount))}</div>
            </li>
          ))}
        </ul>
      </div>

      <BottomNav />
    </div>
  );
}
