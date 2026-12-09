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
    color: 'bg-[#1D1D1F] text-white',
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
    color: 'bg-[#007AFF] text-white',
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
    accent: 'text-[#007AFF] bg-[#007AFF]/10',
    span: 'sm:col-span-7',
  },
  {
    icon: Headphones,
    title: 'Music',
    note: 'Curating chill & focus playlists.',
    accent: 'text-[#FF9500] bg-[#FF9500]/10',
    span: 'sm:col-span-5',
  },
  {
    icon: Coffee,
    title: 'Coffee & Reading',
    note: 'Slow mornings with good essays.',
    accent: 'text-[#34C759] bg-[#34C759]/10',
    span: 'sm:col-span-5',
  },
  {
    icon: Gamepad2,
    title: 'Interactive Worlds',
    note: 'Exploring design in games & digital media.',
    accent: 'text-[#AF52DE] bg-[#AF52DE]/10',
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
    <div className="mx-auto max-w-6xl space-y-20 px-6 py-12 sm:py-16">
      {/* 1. Circular Profile Hero (Social Profile Style) */}
      <FadeIn>
        <section className="flex flex-col items-center text-center">
          {/* Circular Avatar */}
          <div className="relative mb-6">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-tr from-[#007AFF] via-[#5856D6] to-[#FF2D55] p-[3px] shadow-sm sm:h-32 sm:w-32">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-white text-2xl font-semibold text-[#1D1D1F]">
                {settings.owner_name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
            </div>
            <span
              title="Online"
              className="absolute bottom-1.5 right-1.5 h-4 w-4 rounded-full border-2 border-[#F5F5F7] bg-[#34C759]"
            />
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-[#6E6E73] ring-1 ring-black/[0.06]">
            <MapPin className="h-3.5 w-3.5 text-[#007AFF]" />
            <span>{settings.location ?? 'Indonesia'}</span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#1D1D1F] sm:text-5xl">
            {settings.owner_name}
          </h1>

          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            {settings.bio ||
              'Personal digital space — editable introduction from your Admin Dashboard.'}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#007AFF] px-5 py-2.5 text-xs font-medium text-white shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Mail className="h-3.5 w-3.5" /> Say Hello
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-medium text-[#1D1D1F] ring-1 ring-black/[0.08] transition-colors hover:bg-neutral-50"
            >
              Explore Works <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </FadeIn>

      {/* 2. Personal Gallery (1 Row, 5 Visible, Horizontal Slide) */}
      <FadeIn delay={0.05}>
        <section id="gallery">
          <GallerySlider />
        </section>
      </FadeIn>

      {/* 3. Profesi & Keahlian (macOS Window Widget) */}
      <FadeIn delay={0.1}>
        <section className="rounded-3xl bg-white p-6 ring-1 ring-black/[0.06] sm:p-8">
          <div className="mb-6 flex items-center justify-between border-b border-black/[0.06] pb-4">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
              <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
              <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
              <span className="ml-2 text-xs font-mono text-[#6E6E73]">
                profile.overview
              </span>
            </div>
            <Briefcase className="h-4 w-4 text-[#007AFF]" />
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-5">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#007AFF]">
                Role & Focus
              </span>
              <h2 className="text-xl font-semibold text-[#1D1D1F]">
                {settings.headline || 'Your Role / Profession (Editable)'}
              </h2>
              <p className="text-sm leading-relaxed text-[#6E6E73]">
                {settings.bio}
              </p>
            </div>

            <div className="space-y-3 lg:col-span-7">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#6E6E73]">
                Skills & Capabilities
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  'Skill 01 (Editable)',
                  'Skill 02 (Editable)',
                  'Skill 03 (Editable)',
                  'Skill 04 (Editable)',
                  'Skill 05 (Editable)',
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl bg-[#F5F5F7] px-3.5 py-2 text-xs font-medium text-[#1D1D1F] ring-1 ring-black/[0.04]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* 4. Social Media Profile Cards */}
      <FadeIn delay={0.15}>
        <section className="space-y-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#007AFF]">
              Socials
            </span>
            <h2 className="text-lg font-semibold tracking-tight text-[#1D1D1F]">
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
                  className="group flex flex-col justify-between rounded-2xl bg-white p-5 ring-1 ring-black/[0.06] transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold ${social.color}`}
                      >
                        {social.platform.slice(0, 2).toUpperCase()}
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F7] px-2.5 py-1 text-[11px] font-medium text-[#1D1D1F]">
                        <UserPlus className="h-3 w-3 text-[#007AFF]" />
                        {social.followers}
                      </span>
                    </div>

                    <h3 className="mt-4 text-sm font-semibold text-[#1D1D1F]">
                      {social.platform}
                    </h3>
                    <p className="text-xs font-mono text-[#6E6E73]">
                      {social.handle}
                    </p>
                    <p className="mt-2 text-xs text-[#6E6E73]">{social.bio}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-black/[0.05] pt-3 text-xs font-medium text-[#007AFF]">
                    <span>Visit Profile</span>
                    <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      </FadeIn>

      {/* 5. Hobbies & Interests (Asymmetric Bento, Minimal Animation) */}
      <FadeIn delay={0.2}>
        <section className="space-y-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#FF9500]">
              Interests
            </span>
            <h2 className="text-lg font-semibold tracking-tight text-[#1D1D1F]">
              Hobbies & Things I Enjoy
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-12">
            {HOBBIES.map((hobby) => {
              const Icon = hobby.icon;
              return (
                <div
                  key={hobby.title}
                  className={`${hobby.span} flex items-start gap-4 rounded-2xl bg-white p-5 ring-1 ring-black/[0.06] transition-transform duration-200 hover:-translate-y-0.5`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${hobby.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#1D1D1F]">
                      {hobby.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#6E6E73]">
                      {hobby.note}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </FadeIn>

      {/* 6. Karya & Proyek (Photo + Explanation) */}
      <FadeIn delay={0.25}>
        <section className="space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#34C759]">
                Works
              </span>
              <h2 className="text-lg font-semibold tracking-tight text-[#1D1D1F]">
                Selected Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-xs font-medium text-[#007AFF] hover:underline"
            >
              View all →
            </Link>
          </div>

          {projects.length === 0 ? (
            <div className="rounded-2xl bg-white p-8 text-center ring-1 ring-black/[0.06]">
              <Sparkles className="mx-auto h-5 w-5 text-[#007AFF]" />
              <p className="mt-2 text-sm font-medium text-[#1D1D1F]">
                No published projects yet
              </p>
              <p className="mt-1 text-xs text-[#6E6E73]">
                Add your works with photos and descriptions in Admin → Projects.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects#${project.slug}`}
                  className="group overflow-hidden rounded-2xl bg-white ring-1 ring-black/[0.06] transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="aspect-[16/9] w-full bg-gradient-to-br from-neutral-100 to-neutral-200 p-4 flex items-end">
                    <span className="rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-mono uppercase text-[#1D1D1F] backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-semibold text-[#1D1D1F] group-hover:text-[#007AFF]">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 text-[#6E6E73]" />
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#6E6E73]">
                      {project.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </FadeIn>

      {/* 7. Journal + Say Hello CTA */}
      <FadeIn delay={0.3}>
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl bg-white p-6 ring-1 ring-black/[0.06] lg:col-span-7 sm:p-8">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#007AFF]">
                Journal
              </span>
              <Link
                href="/journal"
                className="text-xs font-medium text-[#007AFF] hover:underline"
              >
                Read all →
              </Link>
            </div>

            {journal.length === 0 ? (
              <p className="text-sm text-[#6E6E73]">
                No journal entries published yet.
              </p>
            ) : (
              <div className="divide-y divide-black/[0.06]">
                {journal.map((entry) => (
                  <Link
                    key={entry.id}
                    href={`/journal#${entry.slug}`}
                    className="group flex items-center justify-between gap-4 py-3.5"
                  >
                    <span className="text-sm font-medium text-[#1D1D1F] group-hover:text-[#007AFF]">
                      {entry.title}
                    </span>
                    <span className="shrink-0 text-xs font-mono text-[#6E6E73]">
                      {entry.reading_time_minutes} min
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between rounded-3xl bg-[#1D1D1F] p-6 text-white lg:col-span-5 sm:p-8">
            <div>
              <Compass className="h-6 w-6 text-[#007AFF]" />
              <h2 className="mt-4 text-xl font-semibold">
                Let’s connect & build something meaningful.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                Have an idea, collaboration, or just want to say hi?
              </p>
            </div>

            <Link
              href="/contact"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#007AFF] px-5 py-2.5 text-xs font-medium text-white transition-transform hover:scale-[1.02]"
            >
              <Mail className="h-3.5 w-3.5" /> Get in Touch
            </Link>
          </div>
        </section>
      </FadeIn>
    </div>
  );
}
