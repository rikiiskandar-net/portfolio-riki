'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { SiteSettings } from '@/types/database';

export function Footer({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const year = 2026;

  if (pathname === '/' || pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="border-t border-white/[0.08] bg-[#0B1120]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-10 text-xs text-slate-400 sm:flex-row sm:items-center">
        <p>
          © {year} {settings.owner_name}. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          {settings.github_url && (
            <a
              href={settings.github_url}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#22D3EE]"
            >
              GitHub
            </a>
          )}
          {settings.linkedin_url && (
            <a
              href={settings.linkedin_url}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#22D3EE]"
            >
              LinkedIn
            </a>
          )}
          {settings.x_url && (
            <a
              href={settings.x_url}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#22D3EE]"
            >
              X
            </a>
          )}
          <Link
            href="/admin"
            className="text-slate-600 transition-colors hover:text-slate-300"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
