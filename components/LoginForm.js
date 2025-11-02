"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
  const router = useRouter();
  const search = useSearchParams();
  const redirectTo = search.get('redirect') || '/dashboard';
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
      if (!res.ok) throw new Error('Invalid credentials');
      router.replace(redirectTo);
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="col" style={{ gap: 16 }}>
      <div className="col" style={{ alignItems: 'center', gap: 8, marginTop: 40 }}>
        <img src="/favicon.svg" width={56} height={56} alt="Nova Bank" />
        <h1>Welcome to Nova Bank</h1>
        <div className="muted">Sign in to continue</div>
      </div>
      <input className="input" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
      <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
      {error && <div className="badge" style={{ background: 'rgba(255,77,103,0.15)', color: '#ffb3bf' }}>{error}</div>}
      <button className="btn block" disabled={loading}>{loading ? 'Signing in?' : 'Sign In'}</button>
      <div className="muted" style={{ fontSize: 12, textAlign: 'center' }}>Use any email and password to sign in</div>
    </form>
  );
}
