import Link from 'next/link';
import { cookies } from 'next/headers';
import { verifySession } from '@/lib/auth';

export default async function HomePage() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('karmic_session')?.value;
  const session = await verifySession(sessionToken || null);

  return (
    <div className="stack" style={{ gap: 16 }}>
      <h1 style={{ margin: 0 }}>Welcome to Karmic Canteen</h1>
      <p className="section-title">Reduce waste by pre-confirming your meals for tomorrow.</p>
      <div className="row" style={{ gap: 10 }}>
        {session ? (
          <Link href="/dashboard" className="btn">Go to Dashboard</Link>
        ) : (
          <Link href="/login" className="btn">Login</Link>
        )}
        <Link href="/about" className="btn secondary">Learn more</Link>
      </div>
      <div className="grid">
        <div className="card">
          <h3>Daily Menu</h3>
          <p className="section-title">See breakfast, lunch, and snacks for tomorrow.</p>
        </div>
        <div className="card">
          <h3>Confirm Meals</h3>
          <p className="section-title">Opt-in or out before the cutoff time.</p>
        </div>
        <div className="card">
          <h3>Admin Insights</h3>
          <p className="section-title">Plan quantities and minimize waste with tallies.</p>
        </div>
      </div>
    </div>
  );
}
