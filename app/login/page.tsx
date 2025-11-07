"use client";
import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (res.ok) {
      window.location.href = '/dashboard';
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data?.message || 'Login failed');
    }
  }

  return (
    <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
      <div className="card">
        <h2>Login</h2>
        <p className="section-title">Use your Karmic Solutions credentials</p>
        <form onSubmit={onSubmit} className="stack">
          <label className="label" htmlFor="email">Work Email</label>
          <input id="email" className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="name@karmic.solutions" />
          <label className="label" htmlFor="password">Password</label>
          <input id="password" className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <div className="badge" style={{ color:'#fecaca', background:'#7f1d1d33', border:'1px solid #7f1d1d' }}>{error}</div>}
          <button className="btn" type="submit">Sign in</button>
        </form>
      </div>
      <div className="card">
        <h3>Security</h3>
        <div className="kv"><span>Transport</span><span>TLS 1.2+</span></div>
        <div className="kv"><span>Session</span><span>HttpOnly, sameSite</span></div>
        <div className="kv"><span>Encryption</span><span>JWT (HS256)</span></div>
      </div>
    </div>
  );
}
