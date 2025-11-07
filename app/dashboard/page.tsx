import { cookies } from 'next/headers';
import { formatISODate, getTomorrow, getMenuForDate } from '@/lib/menu';
import { verifySession } from '@/lib/auth';
import MealCard from '@/components/MealCard';

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('karmic_session')?.value;
  const session = await verifySession(sessionToken || null);
  if (!session) {
    return (
      <div className="card">
        <h2>Unauthorized</h2>
        <p>Please login to continue.</p>
      </div>
    );
  }

  const date = getTomorrow();
  const dateStr = formatISODate(date);
  const menu = await getMenuForDate(dateStr);

  return (
    <div className="stack" style={{ gap: 16 }}>
      <h2>Tomorrow's Menu <span className="badge">{dateStr}</span></h2>
      <div className="grid">
        <MealCard mealType="breakfast" date={dateStr} items={menu.breakfast} cutoff="09:00" />
        <MealCard mealType="lunch" date={dateStr} items={menu.lunch} cutoff="12:00" />
        <MealCard mealType="snacks" date={dateStr} items={menu.snacks} cutoff="16:00" />
      </div>
    </div>
  );
}
