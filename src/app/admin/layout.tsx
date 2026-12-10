import Link from 'next/link';
import {
  FileText,
  FolderKanban,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  Settings,
  ExternalLink,
} from 'lucide-react';
import { signOutAction } from './actions';

export const instant = false;

const ADMIN_LINKS = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/hero', label: 'Hero & Profile', icon: Settings },
  { href: '/admin/gallery', label: 'Gallery', icon: ImageIcon },
  { href: '/admin/skills', label: 'Skills & Journey', icon: FolderKanban },
  { href: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { href: '/admin/socials', label: 'Social Media', icon: Mail },
  { href: '/admin/journal', label: 'Journal', icon: FileText },
  { href: '/admin/messages', label: 'Messages', icon: Mail },
  { href: '/admin/settings', label: 'Settings & SEO', icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#0B1120] text-slate-100">
      {/* Sidebar (Desktop) */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-white/10 bg-[#0F172A]/60 p-5 md:flex">
        <div className="space-y-8">
          <Link href="/admin" className="flex items-center gap-2.5 px-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#22D3EE]" />
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-white">
              RIKI // STUDIO
            </span>
          </Link>

          <nav className="space-y-1">
            {ADMIN_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <Icon className="h-4 w-4 text-[#22D3EE]" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-white/10 pt-4">
          <Link
            href="/"
            className="flex items-center justify-between rounded-xl px-3 py-2 text-xs text-slate-400 transition-colors hover:bg-white/[0.04] hover:text-white"
          >
            <span>View Live Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <form action={signOutAction}>
            <button
              type="submit"
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-xs text-rose-400 transition-colors hover:bg-rose-500/10"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Mobile Header */}
        <header className="flex h-14 items-center justify-between border-b border-white/10 bg-[#0F172A]/60 px-5 md:hidden">
          <Link href="/admin" className="text-xs font-mono font-semibold text-white">
            RIKI // STUDIO
          </Link>
          <div className="flex items-center gap-3 text-xs">
            <Link href="/admin/projects" className="text-slate-300">Projects</Link>
            <Link href="/admin/media" className="text-slate-300">Media</Link>
            <Link href="/admin/settings" className="text-slate-300">Settings</Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8 sm:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
