"use client";
import TopBar from "../../components/TopBar";
import BottomNav from "../../components/BottomNav";
import { useBankData } from "../../lib/useBankData";
import { formatCurrency } from "../../lib/data";

export default function AccountsPage() {
  const { data } = useBankData();
  if (!data) return null;
  return (
    <div className="col" style={{ gap: 16 }}>
      <TopBar title="Accounts" />

      <div className="col" style={{ gap: 10 }}>
        {data.accounts.map(a => (
          <div key={a.id} className="card spread" style={{ alignItems: 'center' }}>
            <div className="col" style={{ gap: 4 }}>
              <div style={{ fontWeight: 600 }}>{a.name}</div>
              <div className="muted" style={{ fontSize: 12 }}>{a.type.toUpperCase()}</div>
            </div>
            <div className="mono">{formatCurrency(a.balance)}</div>
          </div>
        ))}
      </div>

      <div className="card col" style={{ gap: 10 }}>
        <h2>All Transactions</h2>
        <div className="hr" />
        <ul className="list">
          {data.transactions.map(t => (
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
