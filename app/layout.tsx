import './globals.css';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { verifySession } from '@/lib/auth';

export const metadata = {
  title: 'Karmic Canteen App',
  description: 'Optimize meal selection and reduce food waste',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get('karmic_session')?.value;
  const session = await verifySession(sessionToken || null);

  return (
    <html lang="en">
      <body>
        <header className="header">
          <div className="container header-inner">
            <Link href="/" className="brand">Karmic Canteen</Link>
            <nav className="nav">
              {session ? (
                <>
                  <Link href="/dashboard">Dashboard</Link>
                  {session.role === 'admin' && <Link href="/admin">Admin</Link>}
                  <form action="/api/auth/logout" method="post" className="logout-form">
                    <button type="submit" className="btn">Logout</button>
                  </form>
                </>
              ) : (
                <Link href="/login">Login</Link>
              )}
            </nav>
          </div>
        </header>
        <main className="container main-content">{children}</main>
        <footer className="footer">
          <div className="container">? {new Date().getFullYear()} Karmic Solutions</div>
        </footer>
      </body>
    </html>
  );
}
