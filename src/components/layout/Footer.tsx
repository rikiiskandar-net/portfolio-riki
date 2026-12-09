import Link from 'next/link';
import type { SiteSettings } from '@/types/database';

export function Footer({ settings }: { settings: SiteSettings }) {
  const year = 2026;

  return (
    <footer className="border-t border-black/[0.06] bg-[#F5F5F7]">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 py-10 text-xs text-[#666666] sm:flex-row sm:items-center">
        <p>
          © {year} {settings.owner_name}. Crafted with clarity.
        </p>

        <div className="flex items-center gap-6">
          {settings.github_url && (
            <a
              href={settings.github_url}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#111111]"
            >
              GitHub
            </a>
          )}
          {settings.linkedin_url && (
            <a
              href={settings.linkedin_url}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#111111]"
            >
              LinkedIn
            </a>
          )}
          {settings.x_url && (
            <a
              href={settings.x_url}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#111111]"
            >
              X
            </a>
          )}
          <Link
            href="/admin"
            className="text-[#999999] transition-colors hover:text-[#111111]"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
