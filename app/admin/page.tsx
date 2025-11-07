import { cookies } from 'next/headers';
import { verifySession } from '@/lib/auth';
import AdminMenuForm from '@/components/AdminMenuForm';
import { formatISODate, getTomorrow } from '@/lib/menu';

export default async function AdminPage() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('karmic_session')?.value;
  const session = await verifySession(sessionToken || null);

  if (!session || session.role !== 'admin') {
    return (
      <div className="card">
        <h2>Admin Only</h2>
        <p>You do not have access to this page.</p>
      </div>
    );
  }

  const dateStr = formatISODate(getTomorrow());

  return (
    <div className="stack" style={{ gap:16 }}>
      <h2>Admin Dashboard</h2>
      <div className="grid">
        <div className="card">
          <h3>Set Menu for <span className="badge">{dateStr}</span></h3>
          <AdminMenuForm date={dateStr} />
        </div>
        <div className="card">
          <h3>Estimated Tallies</h3>
          <p className="section-title">Counts update as employees confirm (demo data)</p>
          <div className="kv"><span>Breakfast</span><span>42</span></div>
          <div className="kv"><span>Lunch</span><span>87</span></div>
          <div className="kv"><span>Snacks</span><span>55</span></div>
        </div>
      </div>
    </div>
  );
}
