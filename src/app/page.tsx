import Link from 'next/link';
import {
  ArrowUpRight,
  Camera,
  Code2,
  Compass,
  ExternalLink,
  Globe,
  Mail,
  Terminal,
} from 'lucide-react';
import {
  getPublishedJournal,
  getPublishedProjects,
  getSiteSettings,
} from '@/lib/data/portfolio';
import { FadeIn } from '@/components/motion/FadeIn';

const SKILLS = [
  {
    group: 'Engineering',
    items: ['TypeScript', 'Next.js', 'React', 'Node.js', 'PostgreSQL', 'Supabase'],
  },
  {
    group: 'Design & UI',
    items: ['Design Systems', 'Tailwind CSS', 'Motion', 'Editorial Layout', 'Prototyping'],
  },
  {
    group: 'Architecture',
    items: ['System Design', 'Row Level Security', 'REST & Edge APIs', 'CI/CD & Vercel'],
  },
];

const EXPERIENCES = [
  {
    period: '2024 — Present',
    role: 'Independent Design Engineer & Systems Architect',
    place: 'Indonesia',
    note: 'Designing and shipping minimalist digital products, full-stack web platforms, and experimental interfaces.',
  },
  {
    period: '2022 — 2024',
    role: 'Full-Stack Web Developer',
    place: 'Remote',
    note: 'Built scalable web applications with TypeScript, Next.js, and PostgreSQL.',
  },
];

const HOBBIES = [
  { icon: Camera, label: 'Street & Minimalist Photography' },
  { icon: Compass, label: 'Visual Architecture & Typography' },
  { icon: Terminal, label: 'Creative Coding & Micro-interactions' },
  { icon: Code2, label: 'Open-Source Exploration' },
];

export default async function HomePage() {
  const [settings, projects, journal] = await Promise.all([
    getSiteSettings(),
    getPublishedProjects(4),
    getPublishedJournal(3),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      {/* 1. Hero / Personal Introduction */}
      <FadeIn>
        <section className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-[#555555]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {settings.location ?? 'Indonesia'}
            </div>

            <h1 className="text-4xl font-medium tracking-[-0.03em] text-[#111111] sm:text-6xl">
              {settings.headline}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#555555] sm:text-lg">
              {settings.bio}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-6 py-3 text-xs font-medium text-white transition-opacity hover:opacity-85"
              >
                Explore Work
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-6 py-3 text-xs font-medium text-[#111111] transition-colors hover:border-black/30"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          {/* Editorial Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-black/[0.08] bg-gradient-to-br from-neutral-200 via-neutral-100 to-stone-200 p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[#666666]">
                <span>PORTRAIT</span>
                <span>00 / INTRO</span>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-[#111111]">
                  {settings.owner_name}
                </p>
                <p className="text-xs text-[#666666]">
                  Personal Digital Identity
                </p>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* 2. About Me */}
      <FadeIn delay={0.05}>
        <section className="mt-28 grid gap-8 border-t border-black/[0.08] pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#888888]">
              01 / About Me
            </span>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-[#444444] lg:col-span-8">
            <p>
              I focus on the intersection of software architecture and editorial
              design—crafting digital products that feel calm, intentional, and
              enduring.
            </p>
            <p className="text-sm text-[#666666]">
              Beyond engineering, this platform serves as a living archive for
              my visual experiments, photography, and written reflections.
            </p>
          </div>
        </section>
      </FadeIn>

      {/* 3. Skills & Technical Abilities */}
      <FadeIn delay={0.1}>
        <section className="mt-24 grid gap-8 border-t border-black/[0.08] pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#888888]">
              02 / Skills
            </span>
          </div>
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            {SKILLS.map((group) => (
              <div key={group.group} className="space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#111111]">
                  {group.group}
                </h3>
                <ul className="space-y-1.5 text-sm text-[#555555]">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* 4. Selected Projects */}
      <FadeIn delay={0.15}>
        <section className="mt-24 space-y-8 border-t border-black/[0.08] pt-12">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-[#888888]">
              03 / Selected Projects
            </span>
            <Link
              href="/projects"
              className="text-xs font-medium text-[#111111] transition-opacity hover:opacity-70"
            >
              View all →
            </Link>
          </div>

          {projects.length === 0 ? (
            <p className="py-6 text-sm text-[#666666]">
              No published projects yet. Add them from the Admin Dashboard.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects#${project.slug}`}
                  className="group rounded-2xl border border-black/[0.08] bg-white p-6 transition-colors hover:border-black/25"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#888888]">
                      {project.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#999999] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111]" />
                  </div>
                  <h3 className="mt-4 text-lg font-medium text-[#111111]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-[#555555]">
                    {project.summary}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>
      </FadeIn>

      {/* 5. Personal Gallery */}
      <FadeIn delay={0.2}>
        <section className="mt-24 space-y-8 border-t border-black/[0.08] pt-12">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-[#888888]">
              04 / Personal Gallery
            </span>
            <span className="text-xs text-[#888888]">Visual Frames</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { title: 'Light & Geometry', ratio: 'aspect-[4/5]' },
              { title: 'Quiet Mornings', ratio: 'aspect-[4/5]' },
              { title: 'Minimalist Spaces', ratio: 'aspect-[4/5]' },
            ].map((frame) => (
              <div
                key={frame.title}
                className={`${frame.ratio} flex flex-col justify-end rounded-2xl border border-black/[0.06] bg-gradient-to-b from-neutral-100 to-neutral-200/80 p-5`}
              >
                <p className="text-xs font-mono text-[#555555]">{frame.title}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* 6. Hobbies & Interests */}
      <FadeIn delay={0.25}>
        <section className="mt-24 grid gap-8 border-t border-black/[0.08] pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#888888]">
              05 / Hobbies & Interests
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {HOBBIES.map((hobby) => {
              const Icon = hobby.icon;
              return (
                <div
                  key={hobby.label}
                  className="flex items-center gap-3 rounded-xl border border-black/[0.06] bg-white px-4 py-3.5"
                >
                  <Icon className="h-4 w-4 text-[#555555]" />
                  <span className="text-sm text-[#222222]">{hobby.label}</span>
                </div>
              );
            })}
          </div>
        </section>
      </FadeIn>

      {/* 7. Experiences & Personal Journey */}
      <FadeIn delay={0.3}>
        <section className="mt-24 grid gap-8 border-t border-black/[0.08] pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#888888]">
              06 / Experiences
            </span>
          </div>
          <div className="divide-y divide-black/[0.08] lg:col-span-8">
            {EXPERIENCES.map((exp) => (
              <div key={exp.role} className="py-5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-medium text-[#111111]">
                    {exp.role}
                  </h3>
                  <span className="text-xs font-mono text-[#888888]">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#777777]">{exp.place}</p>
                <p className="mt-2 text-sm text-[#555555]">{exp.note}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* 8. Social Media */}
      <FadeIn delay={0.35}>
        <section className="mt-24 grid gap-8 border-t border-black/[0.08] pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#888888]">
              07 / Social Media
            </span>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-8">
            {settings.github_url && (
              <a
                href={settings.github_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs text-[#111111] transition-colors hover:border-black/30"
              >
                <ExternalLink className="h-3.5 w-3.5" /> GitHub
              </a>
            )}
            {settings.linkedin_url && (
              <a
                href={settings.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs text-[#111111] transition-colors hover:border-black/30"
              >
                <ExternalLink className="h-3.5 w-3.5" /> LinkedIn
              </a>
            )}
            {settings.x_url && (
              <a
                href={settings.x_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs text-[#111111] transition-colors hover:border-black/30"
              >
                <Globe className="h-3.5 w-3.5" /> X / Twitter
              </a>
            )}
            <a
              href={`mailto:${settings.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs text-[#111111] transition-colors hover:border-black/30"
            >
              <Mail className="h-3.5 w-3.5" /> {settings.email}
            </a>
          </div>
        </section>
      </FadeIn>

      {/* 9. Personal Journal Preview */}
      <FadeIn delay={0.4}>
        <section className="mt-24 space-y-6 border-t border-black/[0.08] pt-12">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-[#888888]">
              08 / Journal
            </span>
            <Link
              href="/journal"
              className="text-xs font-medium text-[#111111] transition-opacity hover:opacity-70"
            >
              Read all →
            </Link>
          </div>

          {journal.length === 0 ? (
            <p className="py-4 text-sm text-[#666666]">
              No published articles yet.
            </p>
          ) : (
            <div className="divide-y divide-black/[0.08]">
              {journal.map((entry) => (
                <Link
                  key={entry.id}
                  href={`/journal#${entry.slug}`}
                  className="group flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="text-sm font-medium text-[#111111] group-hover:underline">
                      {entry.title}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-xs text-[#666666]">
                      {entry.excerpt}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-mono text-[#888888]">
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
