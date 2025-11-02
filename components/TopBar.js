"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function TopBar({ title = "Nova Bank" }) {
  const router = useRouter();
  async function logout() {
    await fetch('/api/auth', { method: 'DELETE' });
    router.replace('/');
  }
  return (
    <div className="navbar" style={{ padding: '10px 12px', margin: '0 -16px' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 0 }}>
        <img src="/favicon.svg" alt="logo" width={28} height={28} />
        <h2 style={{ flex: 1 }}>{title}</h2>
        <button className="btn secondary" onClick={logout}>Logout</button>
      </div>
    </div>
  );
}
