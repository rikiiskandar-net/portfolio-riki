'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  ExternalLink,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Share2,
  Sparkles,
  Sun,
  UserCircle,
} from 'lucide-react';
import { signOutAction } from '@/app/admin/actions';

interface AdminShellProps {
  children: React.ReactNode;
  adminName: string;
  adminEmail: string;
  avatarUrl?: string | null;
}

const NAV_ITEMS = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/hero', label: 'Hero & Profile', icon: UserCircle },
  { href: '/admin/gallery', label: 'Gallery', icon: ImageIcon },
  { href: '/admin/skills', label: 'Skills & Journey', icon: Sparkles },
  { href: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { href: '/admin/socials', label: 'Social Media', icon: Share2 },
  { href: '/admin/journal', label: 'Journal', icon: FileText },
  { href: '/admin/messages', label: 'Messages', icon: Mail },
  { href: '/admin/settings', label: 'Settings & SEO', icon: Settings },
];

export function AdminShell({
  children,
  adminName,
  adminEmail,
  avatarUrl,
}: AdminShellProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('admin-theme');
    if (saved === 'light') setDark(false);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    localStorage.setItem('admin-theme', next ? 'dark' : 'light');
  }

  const initials = adminName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={`flex min-h-screen transition-colors duration-200 ${
        dark ? 'bg-[#0B1120] text-slate-100' : 'bg-[#F5F5F7] text-[#1D1D1F]'
      }`}
    >
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Left Collapsible Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col justify-between border-r transition-all duration-200 md:static ${
          collapsed ? 'md:w-20' : 'md:w-64'
        } ${mobileOpen ? 'translate-x-0 w-64' : '-translate-x-full md:translate-x-0'} ${
          dark
            ? 'border-white/10 bg-[#0F172A]/85 backdrop-blur-xl'
            : 'border-black/[0.08] bg-white/85 backdrop-blur-xl'
        } p-4`}
      >
        <div className="space-y-6">
          {/* Brand + Traffic Lights */}
          <div className="flex items-center justify-between px-2 pt-1">
            {!collapsed && (
              <Link href="/admin" className="flex items-center gap-2.5">
                <span className="flex items-center gap-1.5">
                  <i className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                  <i className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                  <i className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                </span>
                <span className="text-xs font-semibold tracking-tight">
                  Studio
                </span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              aria-label="Toggle sidebar"
              className={`hidden rounded-lg p-1.5 transition-colors md:inline-flex ${
                dark ? 'hover:bg-white/10 text-slate-400' : 'hover:bg-black/5 text-slate-600'
              }`}
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/admin'
                  ? pathname === '/admin'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  title={collapsed ? item.label : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-medium transition-colors ${
                    isActive
                      ? dark
                        ? 'bg-[#22D3EE]/15 text-[#22D3EE]'
                        : 'bg-[#007AFF]/10 text-[#007AFF]'
                      : dark
                      ? 'text-slate-400 hover:bg-white/[0.06] hover:text-white'
                      : 'text-slate-600 hover:bg-black/[0.04] hover:text-[#1D1D1F]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div
          className={`space-y-1 border-t pt-4 ${
            dark ? 'border-white/10' : 'border-black/[0.06]'
          }`}
        >
          <Link
            href="/"
            className={`flex items-center gap-3 rounded-xl px-3 py-2 text-xs transition-colors ${
              dark
                ? 'text-slate-400 hover:bg-white/[0.06] hover:text-white'
                : 'text-slate-600 hover:bg-black/[0.04] hover:text-[#1D1D1F]'
            }`}
          >
            <ExternalLink className="h-4 w-4 shrink-0" />
            {!collapsed && <span>View Live Site</span>}
          </Link>
          <form action={signOutAction}>
            <button
              type="submit"
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-xs text-rose-500 transition-colors hover:bg-rose-500/10"
            >
              <LogOut className="h-4 w-4 shrink-0" />
              {!collapsed && <span>Sign Out</span>}
            </button>
          </form>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex flex-1 flex-col">
        {/* Top Bar with Left Menu Toggle & Top-Right Admin Profile */}
        <header
          className={`sticky top-0 z-30 flex h-16 items-center justify-between border-b px-6 backdrop-blur-xl ${
            dark
              ? 'border-white/10 bg-[#0B1120]/80'
              : 'border-black/[0.06] bg-[#F5F5F7]/80'
          }`}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`rounded-lg p-2 md:hidden ${
                dark ? 'hover:bg-white/10' : 'hover:bg-black/5'
              }`}
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
            <span className="text-xs font-mono uppercase tracking-widest opacity-60">
              Admin Workspace
            </span>
          </div>

          {/* Top-Right: Theme Toggle + Admin Profile */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className={`rounded-full p-2 transition-colors ${
                dark ? 'bg-white/5 hover:bg-white/10' : 'bg-black/5 hover:bg-black/10'
              }`}
            >
              {dark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-700" />}
            </button>

            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-xs font-semibold leading-none">{adminName}</p>
                <p className="mt-1 text-[11px] opacity-60">{adminEmail}</p>
              </div>
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={adminName}
                  className="h-9 w-9 rounded-full object-cover ring-2 ring-[#22D3EE]/50"
                />
              ) : (
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#4285f4] to-[#34a853] text-xs font-bold text-white ring-2 ring-white/20">
                  {initials}
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
