import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { getMenuForDate, Menu } from '@/lib/menu';
import { verifySession } from '@/lib/auth';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get('date');
  if (!date) return NextResponse.json({ message: 'date required' }, { status: 400 });
  const menu = await getMenuForDate(date);
  return NextResponse.json(menu);
}

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('karmic_session')?.value || null;
  const session = await verifySession(sessionToken);
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }
  const body = (await request.json()) as { date?: string; menu?: Menu };
  if (!body.date || !body.menu) return NextResponse.json({ message: 'Invalid payload' }, { status: 400 });
  cookieStore.set(`karmic_menu_${body.date}`, JSON.stringify(body.menu), { httpOnly: true, sameSite: 'lax', secure: true, path: '/', maxAge: 60 * 60 * 24 * 7 });
  return NextResponse.json({ ok: true });
}
