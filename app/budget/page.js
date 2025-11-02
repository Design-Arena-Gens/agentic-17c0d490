"use client";
import TopBar from "../../components/TopBar";
import BottomNav from "../../components/BottomNav";
import { useBankData } from "../../lib/useBankData";

export default function BudgetPage() {
  const { data } = useBankData();
  if (!data) return null;
  return (
    <div className="col" style={{ gap: 16 }}>
      <TopBar title="Budget" />

      <div className="col" style={{ gap: 10 }}>
        {data.budgets.map(b => {
          const pct = Math.min(100, Math.round((b.spent / b.limit) * 100));
          return (
            <div key={b.id} className="card col" style={{ gap: 8 }}>
              <div className="spread"><div style={{ fontWeight: 600 }}>{b.category}</div><div className="muted">{pct}%</div></div>
              <div style={{ height: 8, background: '#0f1420', borderRadius: 999 }}>
                <div style={{ width: pct + '%', height: '100%', background: 'linear-gradient(90deg, #4f8cff, #00d0b3)', borderRadius: 999 }} />
              </div>
              <div className="muted" style={{ fontSize: 12 }}>${b.spent.toFixed(2)} of ${b.limit.toFixed(2)}</div>
            </div>
          );
        })}
      </div>

      <BottomNav />
    </div>
  );
}
