import Link from 'next/link';
import type { SiteSettings } from '@/types/database';

export function Footer({ settings }: { settings: SiteSettings }) {
  const year = 2026;

  return (
    <footer className="border-t border-white/10 bg-neutral-950">
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-neutral-500 sm:flex-row sm:items-center">
        <p>
          © {year} {settings.owner_name}. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          {settings.github_url && (
            <a
              href={settings.github_url}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-neutral-200"
            >
              GitHub
            </a>
          )}
          {settings.linkedin_url && (
            <a
              href={settings.linkedin_url}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-neutral-200"
            >
              LinkedIn
            </a>
          )}
          {settings.x_url && (
            <a
              href={settings.x_url}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-neutral-200"
            >
              X
            </a>
          )}
          <Link
            href="/admin"
            className="text-neutral-600 transition-colors hover:text-neutral-300"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
