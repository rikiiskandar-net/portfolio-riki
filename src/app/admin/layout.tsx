import Link from 'next/link';
import { signOutAction } from './actions';

export const instant = false;

const ADMIN_LINKS = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/projects', label: 'Projects' },
  { href: '/admin/journal', label: 'Journal' },
  { href: '/admin/settings', label: 'Settings & SEO' },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="border-b border-white/10 bg-neutral-950/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <Link href="/admin" className="text-xs font-mono uppercase tracking-widest text-white">
              RIKI // ADMIN
            </Link>
            <nav className="hidden items-center gap-5 sm:flex">
              {ADMIN_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs text-neutral-400 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-xs text-neutral-500 transition-colors hover:text-neutral-200"
            >
              View Site ↗
            </Link>
            <form action={signOutAction}>
              <button
                type="submit"
                className="rounded-full border border-white/15 px-3 py-1 text-xs text-neutral-300 transition-colors hover:border-white/30 hover:text-white"
              >
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
    </div>
  );
}
