import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { createSession } from '@/lib/auth';

export async function POST(request: Request) {
  const { email, password } = await request.json();

  if (typeof email !== 'string' || typeof password !== 'string') {
    return NextResponse.json({ message: 'Invalid payload' }, { status: 400 });
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ message: 'Invalid email' }, { status: 400 });
  }

  // Basic domain check to simulate enterprise credential scope
  const allowed = email.toLowerCase().endsWith('@karmic.solutions') || email.toLowerCase().endsWith('@karmicsolutions.com');
  if (!allowed) {
    return NextResponse.json({ message: 'Use your Karmic Solutions email' }, { status: 401 });
  }

  // For demo: accept any password length >= 6
  if (password.length < 6) {
    return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
  }

  const token = await createSession(email);
  const res = NextResponse.json({ ok: true });
  const cookieStore = await cookies();
  cookieStore.set('karmic_session', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
