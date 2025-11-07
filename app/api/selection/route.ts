import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { verifySession } from '@/lib/auth';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get('date');
  const meal = searchParams.get('meal');
  if (!date || !meal) return NextResponse.json({ message: 'date and meal required' }, { status: 400 });

  const cookieStore = await cookies();
  const token = cookieStore.get('karmic_session')?.value || null;
  const session = await verifySession(token);
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const key = `karmic_selection_${session.email}_${date}_${meal}`;
  const val = cookieStore.get(key)?.value;
  if (!val) return NextResponse.json({ optedIn: false });
  try { return NextResponse.json(JSON.parse(val)); } catch { return NextResponse.json({ optedIn: false }); }
}

export async function POST(request: Request) {
  const { date, meal, optedIn } = await request.json();
  if (!date || !meal || typeof optedIn !== 'boolean') {
    return NextResponse.json({ message: 'Invalid payload' }, { status: 400 });
  }
  const cookieStore = await cookies();
  const token = cookieStore.get('karmic_session')?.value || null;
  const session = await verifySession(token);
  if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const key = `karmic_selection_${session.email}_${date}_${meal}`;
  cookieStore.set(key, JSON.stringify({ optedIn }), { httpOnly: true, sameSite: 'lax', secure: true, path: '/', maxAge: 60 * 60 * 24 * 7 });
  return NextResponse.json({ ok: true });
}
