import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  getPublishedJournal,
  getPublishedProjects,
  getSiteSettings,
} from '@/lib/data/portfolio';
import { FadeIn } from '@/components/motion/FadeIn';

export default async function HomePage() {
  const [settings, projects, journal] = await Promise.all([
    getSiteSettings(),
    getPublishedProjects(4),
    getPublishedJournal(3),
  ]);

  return (
    <div className="mx-auto max-w-4xl px-6 py-20 sm:py-28">
      {/* Hero / Identity */}
      <FadeIn>
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-neutral-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {settings.location ?? 'Available for select work'}
          </div>

          <h1 className="text-3xl font-medium tracking-tight text-white sm:text-5xl">
            {settings.headline}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
            {settings.bio}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-medium text-neutral-950 transition-transform hover:scale-[1.02]"
            >
              Explore Work
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-neutral-200 transition-colors hover:border-white/30 hover:bg-white/5"
            >
              Get in Touch
            </Link>
          </div>
        </section>
      </FadeIn>

      {/* Selected Projects */}
      <FadeIn delay={0.1}>
        <section className="mt-24 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-400">
              Selected Projects
            </h2>
            <Link
              href="/projects"
              className="text-xs text-neutral-400 transition-colors hover:text-white"
            >
              View all →
            </Link>
          </div>

          {projects.length === 0 ? (
            <p className="py-8 text-sm text-neutral-500">
              No published projects yet. Add them from the Admin Dashboard.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects#${project.slug}`}
                  className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-white/25 hover:bg-white/[0.04]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                      {project.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-neutral-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </div>
                  <h3 className="mt-3 text-base font-medium text-neutral-100">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-neutral-400">
                    {project.summary}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>
      </FadeIn>

      {/* Latest Journal */}
      <FadeIn delay={0.2}>
        <section className="mt-24 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-400">
              Journal
            </h2>
            <Link
              href="/journal"
              className="text-xs text-neutral-400 transition-colors hover:text-white"
            >
              Read all →
            </Link>
          </div>

          {journal.length === 0 ? (
            <p className="py-8 text-sm text-neutral-500">
              No published articles yet.
            </p>
          ) : (
            <div className="divide-y divide-white/10">
              {journal.map((entry) => (
                <Link
                  key={entry.id}
                  href={`/journal#${entry.slug}`}
                  className="group flex flex-col justify-between gap-2 py-4 transition-colors sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="text-sm font-medium text-neutral-200 group-hover:text-white">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-xs text-neutral-500 line-clamp-1">
                      {entry.excerpt}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-mono text-neutral-500">
                    {entry.reading_time_minutes} min read
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </FadeIn>
    </div>
  );
}
