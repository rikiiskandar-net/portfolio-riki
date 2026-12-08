import { createClient } from '@/lib/supabase/server';
import type { JournalEntry } from '@/types/database';
import { createJournalAction, deleteJournalAction } from '../actions';

export default async function AdminJournalPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('jurnal')
    .select('*')
    .order('created_at', { ascending: false });

  const entries = (data ?? []) as JournalEntry[];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-white">
          Manage Journal
        </h1>
        <p className="mt-1 text-xs text-neutral-500">
          Write and publish articles.
        </p>
      </div>

      <form
        action={createJournalAction}
        className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6"
      >
        <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-400">
          New Article
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <input
            name="title"
            required
            placeholder="Article Title"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white placeholder:text-neutral-600 focus:border-white/30 focus:outline-none"
          />
          <input
            name="slug"
            required
            placeholder="article-slug"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white placeholder:text-neutral-600 focus:border-white/30 focus:outline-none"
          />
        </div>

        <input
          name="excerpt"
          required
          placeholder="Short excerpt"
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white placeholder:text-neutral-600 focus:border-white/30 focus:outline-none"
        />

        <textarea
          name="content"
          rows={5}
          required
          placeholder="Article content..."
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white placeholder:text-neutral-600 focus:border-white/30 focus:outline-none"
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <input
            name="tags"
            placeholder="architecture, design"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white placeholder:text-neutral-600 focus:border-white/30 focus:outline-none"
          />
          <input
            name="reading_time_minutes"
            type="number"
            defaultValue={3}
            min={1}
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-white/30 focus:outline-none"
          />
          <select
            name="status"
            defaultValue="published"
            className="rounded-xl border border-white/10 bg-neutral-900 px-3.5 py-2 text-sm text-white focus:border-white/30 focus:outline-none"
          >
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>

        <button
          type="submit"
          className="rounded-full bg-white px-5 py-2 text-xs font-medium text-neutral-950 transition-opacity hover:opacity-90"
        >
          Publish Entry
        </button>
      </form>

      <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
        {entries.length === 0 ? (
          <p className="p-6 text-sm text-neutral-500">No journal entries yet.</p>
        ) : (
          entries.map((entry) => (
            <div
              key={entry.id}
              className="flex items-center justify-between gap-4 p-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-white">
                    {entry.title}
                  </span>
                  <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-mono uppercase text-neutral-400">
                    {entry.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-neutral-500">{entry.excerpt}</p>
              </div>

              <form action={deleteJournalAction.bind(null, entry.id)}>
                <button
                  type="submit"
                  className="text-xs text-red-400 transition-colors hover:text-red-300"
                >
                  Delete
                </button>
              </form>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
