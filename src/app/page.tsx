import Link from 'next/link';
import {
  ArrowUpRight,
  Camera,
  Compass,
  ExternalLink,
  Mail,
  Sparkles,
} from 'lucide-react';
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
    <div className="mx-auto max-w-6xl px-6 py-14 sm:py-24">
      {/* 1. Asymmetric Editorial Hero */}
      <FadeIn>
        <section className="grid items-end gap-10 lg:grid-cols-12">
          <div className="space-y-7 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-[#111111] ring-1 ring-black/10">
              <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
              <span>{settings.location ?? 'Indonesia'}</span>
            </div>

            <h1 className="text-5xl font-semibold tracking-[-0.035em] text-[#111111] sm:text-7xl">
              {settings.owner_name}
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-[#374151] sm:text-xl">
              {settings.bio ||
                'Personal digital space — editable introduction from your Admin Dashboard.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#about"
                className="rounded-full bg-[#111111] px-6 py-3 text-xs font-medium text-white transition-colors hover:bg-[#2563EB]"
              >
                About Me
              </a>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-6 py-3 text-xs font-medium text-[#111111] ring-1 ring-black/15 transition-colors hover:ring-black/40"
              >
                Projects <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href="#gallery"
                className="rounded-full px-4 py-3 text-xs font-medium text-[#4B5563] transition-colors hover:text-[#111111]"
              >
                Gallery
              </a>
              <Link
                href="/contact"
                className="rounded-full px-4 py-3 text-xs font-medium text-[#4B5563] transition-colors hover:text-[#111111]"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Prominent Personal Photo Frame */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-[#EDEAE4] via-[#E5E1D8] to-[#D8D2C5] p-7 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-[#4B5563]">
                <span>PERSONAL PHOTO</span>
                <span>01</span>
              </div>
              <div className="rounded-2xl bg-white/85 p-4 backdrop-blur-sm">
                <p className="text-sm font-medium text-[#111111]">
                  {settings.owner_name}
                </p>
                <p className="text-xs text-[#4B5563]">
                  Upload your portrait in Admin → Media
                </p>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* 2. About Me (Editorial Storytelling) */}
      <FadeIn delay={0.05}>
        <section
          id="about"
          className="mt-28 grid gap-8 border-t border-black/10 pt-14 lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#2563EB]">
              01 / About Me
            </span>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#111111]">
              Who I am
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-[#374151] lg:col-span-8">
            <p>
              {settings.bio ||
                'Add your personal story, background, and what drives you in Admin → Settings.'}
            </p>
          </div>
        </section>
      </FadeIn>

      {/* 3. Selective Bento: Skills + Hobbies & Interests */}
      <FadeIn delay={0.1}>
        <section className="mt-24 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl bg-white p-8 ring-1 ring-black/[0.06] lg:col-span-7">
            <span className="text-xs font-mono uppercase tracking-widest text-[#2563EB]">
              02 / Skills & Abilities
            </span>
            <h3 className="mt-3 text-xl font-semibold text-[#111111]">
              Core Capabilities
            </h3>
            <p className="mt-2 text-sm text-[#4B5563]">
              Editable placeholder — list your real technical and creative skills here.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Skill Placeholder 01', 'Skill Placeholder 02', 'Skill Placeholder 03', 'Skill Placeholder 04'].map(
                (skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#F8F7F4] px-4 py-2 text-xs font-medium text-[#111111]"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="rounded-3xl bg-[#111111] p-8 text-white lg:col-span-5">
            <span className="text-xs font-mono uppercase tracking-widest text-[#EA580C]">
              03 / Hobbies & Interests
            </span>
            <h3 className="mt-3 text-xl font-semibold">Beyond Work</h3>
            <ul className="mt-6 space-y-3 text-sm text-neutral-300">
              <li className="flex items-center gap-3">
                <Camera className="h-4 w-4 text-[#EA580C]" />
                <span>Photography (Editable)</span>
              </li>
              <li className="flex items-center gap-3">
                <Compass className="h-4 w-4 text-[#EA580C]" />
                <span>Exploration & Travel (Editable)</span>
              </li>
              <li className="flex items-center gap-3">
                <Sparkles className="h-4 w-4 text-[#EA580C]" />
                <span>Creative Interests (Editable)</span>
              </li>
            </ul>
          </div>
        </section>
      </FadeIn>

      {/* 4. Selected Projects (Editorial List) */}
      <FadeIn delay={0.15}>
        <section className="mt-28 space-y-8 border-t border-black/10 pt-14">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#2563EB]">
                04 / Selected Projects
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#111111]">
                Works & Experiments
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-xs font-medium text-[#111111] underline underline-offset-4 hover:text-[#2563EB]"
            >
              View all projects →
            </Link>
          </div>

          {projects.length === 0 ? (
            <p className="text-sm text-[#4B5563]">
              No published projects yet. Add your projects in Admin → Projects.
            </p>
          ) : (
            <div className="divide-y divide-black/10">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects#${project.slug}`}
                  className="group flex flex-col justify-between gap-4 py-6 transition-colors sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#6B7280]">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-medium text-[#111111] group-hover:text-[#2563EB]">
                      {project.title}
                    </h3>
                    <p className="max-w-2xl text-sm text-[#4B5563]">
                      {project.summary}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#6B7280] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]" />
                </Link>
              ))}
            </div>
          )}
        </section>
      </FadeIn>

      {/* 5. Personal Gallery (Asymmetric Mosaic) */}
      <FadeIn delay={0.2}>
        <section id="gallery" className="mt-28 space-y-8 border-t border-black/10 pt-14">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#EA580C]">
              05 / Personal Gallery
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#111111]">
              Visual Moments
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-12">
            <div className="aspect-[16/10] rounded-3xl bg-[#EAE6DF] p-6 flex items-end sm:col-span-7">
              <span className="text-xs font-mono text-[#4B5563]">Photo Frame 01</span>
            </div>
            <div className="aspect-[4/5] rounded-3xl bg-[#E2DDD4] p-6 flex items-end sm:col-span-5">
              <span className="text-xs font-mono text-[#4B5563]">Photo Frame 02</span>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* 6. Experiences */}
      <FadeIn delay={0.25}>
        <section className="mt-28 grid gap-8 border-t border-black/10 pt-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#2563EB]">
              06 / Experiences
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#111111]">
              Journey
            </h2>
          </div>
          <div className="space-y-6 lg:col-span-8">
            <div className="border-l-2 border-black/10 pl-5">
              <span className="text-xs font-mono text-[#6B7280]">Year — Present</span>
              <h3 className="mt-1 text-base font-medium text-[#111111]">
                Experience Placeholder
              </h3>
              <p className="mt-1 text-sm text-[#4B5563]">
                Add your real roles, milestones, and personal journey here.
              </p>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* 7. Social Media & Journal Preview */}
      <FadeIn delay={0.3}>
        <section className="mt-28 grid gap-12 border-t border-black/10 pt-14 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <span className="text-xs font-mono uppercase tracking-widest text-[#2563EB]">
              07 / Connect
            </span>
            <h2 className="text-2xl font-semibold tracking-tight text-[#111111]">
              Social & Contact
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {settings.github_url && (
                <a
                  href={settings.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#111111] ring-1 ring-black/10 hover:ring-black/30"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> GitHub
                </a>
              )}
              {settings.linkedin_url && (
                <a
                  href={settings.linkedin_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#111111] ring-1 ring-black/10 hover:ring-black/30"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> LinkedIn
                </a>
              )}
              <a
                href={`mailto:${settings.email}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white hover:bg-[#2563EB]"
              >
                <Mail className="h-3.5 w-3.5" /> Email Me
              </a>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-widest text-[#2563EB]">
                08 / Personal Journal
              </span>
              <Link
                href="/journal"
                className="text-xs font-medium text-[#111111] hover:text-[#2563EB]"
              >
                Read all →
              </Link>
            </div>

            {journal.length === 0 ? (
              <p className="text-sm text-[#4B5563]">
                No published journal entries yet.
              </p>
            ) : (
              <div className="divide-y divide-black/10">
                {journal.map((entry) => (
                  <Link
                    key={entry.id}
                    href={`/journal#${entry.slug}`}
                    className="group flex items-center justify-between gap-4 py-3.5"
                  >
                    <span className="text-sm font-medium text-[#111111] group-hover:text-[#2563EB]">
                      {entry.title}
                    </span>
                    <span className="shrink-0 text-xs font-mono text-[#6B7280]">
                      {entry.reading_time_minutes} min
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </FadeIn>
    </div>
  );
}
