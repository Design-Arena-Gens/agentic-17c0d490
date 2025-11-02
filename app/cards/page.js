"use client";
import TopBar from "../../components/TopBar";
import BottomNav from "../../components/BottomNav";
import { useBankData } from "../../lib/useBankData";

export default function CardsPage() {
  const { data } = useBankData();
  if (!data) return null;
  return (
    <div className="col" style={{ gap: 16 }}>
      <TopBar title="Cards" />

      <div className="col" style={{ gap: 10 }}>
        {data.cards.map(c => (
          <div key={c.id} className="card spread" style={{ alignItems: 'center' }}>
            <div className="col" style={{ gap: 4 }}>
              <div style={{ fontWeight: 600 }}>{c.type} ???? {c.last4}</div>
              <div className="muted" style={{ fontSize: 12 }}>Status: {c.status}</div>
            </div>
            <button className="btn secondary">Freeze</button>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
