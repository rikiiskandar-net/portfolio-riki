import { createClient } from '@/lib/supabase/server';
import type { ContactMessage } from '@/types/database';

export default async function AdminOverviewPage() {
  const supabase = await createClient();

  const [projectsRes, journalRes, messagesRes, analyticsRes] = await Promise.all([
    supabase.from('proyek').select('id', { count: 'exact', head: true }),
    supabase.from('jurnal').select('id', { count: 'exact', head: true }),
    supabase
      .from('pesan_kontak')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5),
    supabase.from('analitik').select('id', { count: 'exact', head: true }),
  ]);

  const messages = (messagesRes.data ?? []) as ContactMessage[];

  const stats = [
    { label: 'Total Projects', value: projectsRes.count ?? 0 },
    { label: 'Journal Entries', value: journalRes.count ?? 0 },
    { label: 'Recent Messages', value: messages.length },
    { label: 'Tracked Views', value: analyticsRes.count ?? 0 },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-white">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-xs text-neutral-500">
          Centralized control for your public portfolio platform.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
          >
            <p className="text-xs font-mono text-neutral-500">{stat.label}</p>
            <p className="mt-2 text-2xl font-medium text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      <section className="space-y-4">
        <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-400">
          Recent Contact Messages
        </h2>

        {messages.length === 0 ? (
          <p className="text-sm text-neutral-500">No messages received yet.</p>
        ) : (
          <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
            {messages.map((msg) => (
              <div key={msg.id} className="space-y-1 p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-white">
                    {msg.name} ({msg.email})
                  </span>
                  <span className="font-mono text-neutral-500">
                    {new Date(msg.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-xs font-medium text-neutral-300">{msg.subject}</p>
                <p className="text-xs text-neutral-400">{msg.message}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
