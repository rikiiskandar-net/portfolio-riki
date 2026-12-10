import Link from 'next/link';
import {
  ArrowUpRight,
  Briefcase,
  Camera,
  Coffee,
  Compass,
  ExternalLink,
  Gamepad2,
  Headphones,
  Mail,
  MapPin,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import {
  getPublishedJournal,
  getPublishedProjects,
  getSiteSettings,
} from '@/lib/data/portfolio';
import { FadeIn } from '@/components/motion/FadeIn';
import { GallerySlider } from '@/components/home/GallerySlider';

const SOCIAL_PROFILES = [
  {
    platform: 'GitHub',
    handle: '@rikiiskandar-net',
    followers: 'Editable',
    bio: 'Code, experiments & open-source',
    color: 'bg-white/10 text-white',
    hrefKey: 'github_url' as const,
  },
  {
    platform: 'Instagram',
    handle: '@riki.iskandar',
    followers: 'Editable',
    bio: 'Daily frames & visual notes',
    color: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white',
    href: '#',
  },
  {
    platform: 'X / Twitter',
    handle: '@rikiiskandar',
    followers: 'Editable',
    bio: 'Thoughts, tech & random ideas',
    color: 'bg-[#22D3EE]/20 text-[#22D3EE]',
    hrefKey: 'x_url' as const,
  },
  {
    platform: 'LinkedIn',
    handle: 'Riki Iskandar',
    followers: 'Editable',
    bio: 'Professional journey & network',
    color: 'bg-[#0A66C2] text-white',
    hrefKey: 'linkedin_url' as const,
  },
];

const HOBBIES = [
  {
    icon: Camera,
    title: 'Photography',
    note: 'Capturing everyday light & minimalist geometry.',
    accent: 'text-[#22D3EE] bg-[#22D3EE]/10',
    span: 'sm:col-span-7',
  },
  {
    icon: Headphones,
    title: 'Music',
    note: 'Curating chill & focus playlists.',
    accent: 'text-[#F43F5E] bg-[#F43F5E]/10',
    span: 'sm:col-span-5',
  },
  {
    icon: Coffee,
    title: 'Coffee & Reading',
    note: 'Slow mornings with good essays.',
    accent: 'text-emerald-400 bg-emerald-400/10',
    span: 'sm:col-span-5',
  },
  {
    icon: Gamepad2,
    title: 'Interactive Worlds',
    note: 'Exploring design in games & digital media.',
    accent: 'text-amber-400 bg-amber-400/10',
    span: 'sm:col-span-7',
  },
];

export default async function HomePage() {
  const [settings, projects, journal] = await Promise.all([
    getSiteSettings(),
    getPublishedProjects(4),
    getPublishedJournal(3),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-6">
      {/* 1. Full-Page Hero (100vh) with Transparent Cutout Slot */}
      <FadeIn>
        <section className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center py-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Intro & CTA */}
          <div className="space-y-6 lg:col-span-7">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#F43F5E]">
              Hello, I&apos;m {settings.owner_name}
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              {settings.headline || 'Personal Digital Identity'}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {settings.bio ||
                'Personal digital space — editable introduction from your Admin Dashboard.'}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#22D3EE] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0B1120] transition-transform hover:scale-[1.03]"
              >
                <Mail className="h-3.5 w-3.5" /> Hire Me / Say Hello
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-6 py-3 text-xs font-medium text-white transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
              >
                Explore Works <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Cutout Photo Slot (Transparent PNG Ready) */}
          <div className="relative mt-12 flex items-end justify-center lg:col-span-5 lg:mt-0">
            <div className="relative flex aspect-[4/5] w-full max-w-sm items-end justify-center overflow-hidden">
              {/* Geometric / Wave Accent Behind Cutout */}
              <div className="absolute inset-x-4 bottom-0 h-[75%] rounded-t-[120px] bg-gradient-to-tr from-[#22D3EE]/25 via-[#0EA5E9]/15 to-[#F43F5E]/20 blur-xl" />
              <div className="absolute bottom-0 h-[72%] w-[88%] rounded-t-full border border-[#22D3EE]/30 bg-gradient-to-b from-[#22D3EE]/10 to-transparent" />

              {/* Cutout Placeholder (Replace with transparent PNG) */}
              <div className="relative z-10 flex h-[85%] w-[80%] flex-col items-center justify-center rounded-t-full border border-dashed border-white/20 bg-white/[0.02] p-6 text-center backdrop-blur-sm">
                <span className="text-xs font-mono uppercase tracking-widest text-[#22D3EE]">
                  Cutout Photo
                </span>
                <p className="mt-2 text-xs text-slate-400">
                  Slot foto PNG tanpa background
                </p>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      <div className="space-y-24 pb-24">
        {/* 2. Profile / About Me (Circular Avatar + Biodata) */}
        <FadeIn delay={0.05}>
          <section className="grid items-center gap-10 rounded-3xl border border-white/10 bg-white/[0.02] p-8 lg:grid-cols-12">
            <div className="flex flex-col items-center text-center lg:col-span-4">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-tr from-[#22D3EE] to-[#F43F5E] p-[3px]">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0B1120] text-2xl font-bold text-white">
                  {settings.owner_name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
              </div>
              <p className="mt-4 text-base font-semibold text-white">
                {settings.owner_name}
              </p>
              <span className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" />
                {settings.location ?? 'Indonesia'}
              </span>
            </div>

            <div className="space-y-4 lg:col-span-8">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F43F5E]">
                Profile
              </span>
              <h2 className="text-2xl font-semibold text-white">
                About Me
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                {settings.bio}
              </p>
            </div>
          </section>
        </FadeIn>

        {/* 3. Gallery Slide (1 Row, 5 Visible) */}
        <FadeIn delay={0.1}>
          <section id="gallery">
            <GallerySlider />
          </section>
        </FadeIn>

        {/* 4. Profesi & Keahlian */}
        <FadeIn delay={0.15}>
          <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-8">
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#22D3EE]">
                Profession & Skills
              </span>
              <Briefcase className="h-4 w-4 text-[#22D3EE]" />
            </div>

            <div className="flex flex-wrap gap-2.5">
              {[
                'Skill 01 (Editable)',
                'Skill 02 (Editable)',
                'Skill 03 (Editable)',
                'Skill 04 (Editable)',
                'Skill 05 (Editable)',
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        </FadeIn>

        {/* 5. Social Media Profile Cards */}
        <FadeIn delay={0.2}>
          <section className="space-y-5">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#22D3EE]">
                Socials
              </span>
              <h2 className="text-xl font-semibold text-white">
                Find Me Online
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SOCIAL_PROFILES.map((social) => {
                const url = social.hrefKey
                  ? settings[social.hrefKey] ?? '#'
                  : social.href ?? '#';

                return (
                  <a
                    key={social.platform}
                    href={url}
                    target={url !== '#' ? '_blank' : undefined}
                    rel={url !== '#' ? 'noreferrer' : undefined}
                    className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all hover:-translate-y-0.5 hover:border-[#22D3EE]/40"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold ${social.color}`}
                        >
                          {social.platform.slice(0, 2).toUpperCase()}
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-slate-300">
                          <UserPlus className="h-3 w-3 text-[#22D3EE]" />
                          {social.followers}
                        </span>
                      </div>

                      <h3 className="mt-4 text-sm font-semibold text-white">
                        {social.platform}
                      </h3>
                      <p className="text-xs font-mono text-slate-400">
                        {social.handle}
                      </p>
                      <p className="mt-2 text-xs text-slate-400">{social.bio}</p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-medium text-[#22D3EE]">
                      <span>Visit Profile</span>
                      <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        </FadeIn>

        {/* 6. Hobbies & Interests */}
        <FadeIn delay={0.25}>
          <section className="space-y-5">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#F43F5E]">
                Interests
              </span>
              <h2 className="text-xl font-semibold text-white">
                Hobbies & Things I Enjoy
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-12">
              {HOBBIES.map((hobby) => {
                const Icon = hobby.icon;
                return (
                  <div
                    key={hobby.title}
                    className={`${hobby.span} flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-transform duration-200 hover:-translate-y-0.5`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${hobby.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {hobby.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {hobby.note}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </FadeIn>

        {/* 7. Karya & Proyek */}
        <FadeIn delay={0.3}>
          <section className="space-y-5">
            <div className="flex items-end justify-between">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#22D3EE]">
                  Works
                </span>
                <h2 className="text-xl font-semibold text-white">
                  Selected Projects
                </h2>
              </div>
              <Link
                href="/projects"
                className="text-xs font-medium text-[#22D3EE] hover:underline"
              >
                View all →
              </Link>
            </div>

            {projects.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center">
                <Sparkles className="mx-auto h-5 w-5 text-[#22D3EE]" />
                <p className="mt-2 text-sm font-medium text-white">
                  No published projects yet
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Add your works with photos and descriptions in Admin → Projects.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                {projects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects#${project.slug}`}
                    className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-all hover:-translate-y-0.5 hover:border-[#22D3EE]/40"
                  >
                    <div className="flex aspect-[16/9] w-full items-end bg-gradient-to-br from-slate-800 to-slate-900 p-4">
                      <span className="rounded-full border border-white/10 bg-[#0B1120]/80 px-2.5 py-1 text-[10px] font-mono uppercase text-[#22D3EE] backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-semibold text-white group-hover:text-[#22D3EE]">
                          {project.title}
                        </h3>
                        <ArrowUpRight className="h-4 w-4 text-slate-400" />
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                        {project.summary}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </FadeIn>

        {/* 8. Journal + Say Hello CTA */}
        <FadeIn delay={0.35}>
          <section className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 lg:col-span-7">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#22D3EE]">
                  Journal
                </span>
                <Link
                  href="/journal"
                  className="text-xs font-medium text-[#22D3EE] hover:underline"
                >
                  Read all →
                </Link>
              </div>

              {journal.length === 0 ? (
                <p className="text-sm text-slate-400">
                  No journal entries published yet.
                </p>
              ) : (
                <div className="divide-y divide-white/10">
                  {journal.map((entry) => (
                    <Link
                      key={entry.id}
                      href={`/journal#${entry.slug}`}
                      className="group flex items-center justify-between gap-4 py-3.5"
                    >
                      <span className="text-sm font-medium text-white group-hover:text-[#22D3EE]">
                        {entry.title}
                      </span>
                      <span className="shrink-0 text-xs font-mono text-slate-400">
                        {entry.reading_time_minutes} min
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-[#22D3EE]/30 bg-gradient-to-br from-[#22D3EE]/10 to-[#0B1120] p-6 sm:p-8 lg:col-span-5">
              <div>
                <Compass className="h-6 w-6 text-[#22D3EE]" />
                <h2 className="mt-4 text-xl font-semibold text-white">
                  Let’s connect & build something meaningful.
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Have an idea, collaboration, or just want to say hi?
                </p>
              </div>

              <Link
                href="/contact"
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#22D3EE] px-5 py-2.5 text-xs font-semibold text-[#0B1120] transition-transform hover:scale-[1.03]"
              >
                <Mail className="h-3.5 w-3.5" /> Get in Touch
              </Link>
            </div>
          </section>
        </FadeIn>
      </div>
    </div>
  );
}
