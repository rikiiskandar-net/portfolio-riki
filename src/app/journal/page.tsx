import { getPublishedJournal } from '@/lib/data/portfolio';
import { FadeIn } from '@/components/motion/FadeIn';

export default async function JournalPage() {
  const entries = await getPublishedJournal();

  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <FadeIn>
        <div className="space-y-3 border-b border-black/[0.08] pb-8">
          <h1 className="text-3xl font-medium tracking-tight text-[#111111]">
            Journal
          </h1>
          <p className="text-sm text-[#555555]">
            Notes on software architecture, design engineering, and personal reflections.
          </p>
        </div>
      </FadeIn>

      <div className="mt-12 divide-y divide-black/[0.08]">
        {entries.length === 0 ? (
          <p className="py-8 text-sm text-[#666666]">
            No published journal entries yet.
          </p>
        ) : (
          entries.map((entry, index) => (
            <FadeIn key={entry.id} delay={index * 0.05}>
              <article id={entry.slug} className="py-8">
                <div className="flex items-center gap-3 text-xs font-mono text-[#888888]">
                  <span>{entry.reading_time_minutes} min read</span>
                  {entry.published_at && (
                    <>
                      <span>·</span>
                      <time dateTime={entry.published_at}>
                        {new Date(entry.published_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </time>
                    </>
                  )}
                </div>

                <h2 className="mt-2 text-xl font-medium text-[#111111]">
                  {entry.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                  {entry.excerpt}
                </p>

                {entry.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-neutral-100 px-2 py-0.5 text-[11px] font-mono text-[#555555]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </FadeIn>
          ))
        )}
      </div>
    </div>
  );
}
