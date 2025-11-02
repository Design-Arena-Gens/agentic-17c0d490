"use client";
import TopBar from "../../components/TopBar";
import BottomNav from "../../components/BottomNav";
import { useBankData } from "../../lib/useBankData";

export default function TransfersPage() {
  const { data, transfer } = useBankData();
  if (!data) return null;
  async function onSubmit(formData) {
    const fromId = formData.get('from');
    const toId = formData.get('to');
    const amount = formData.get('amount');
    transfer(fromId, toId, amount, 'App Transfer');
    alert('Transfer completed');
  }
  return (
    <div className="col" style={{ gap: 16 }}>
      <TopBar title="Transfer" />

      <form action={onSubmit} className="card col" style={{ gap: 12 }}>
        <div className="col">
          <label className="muted">From account</label>
          <select name="from" className="input">
            {data.accounts.map(a => (
              <option key={a.id} value={a.id}>{a.name}</option>
            ))}
          </select>
        </div>
        <div className="col">
          <label className="muted">To account</label>
          <select name="to" className="input">
            {data.accounts.map(a => (
              <option key={a.id} value={a.id}>{a.name}</option>
            ))}
          </select>
        </div>
        <div className="col">
          <label className="muted">Amount</label>
          <input className="input" type="number" min="0" step="0.01" name="amount" placeholder="0.00" required />
        </div>
        <button className="btn">Submit Transfer</button>
      </form>

      <BottomNav />
    </div>
  );
}
