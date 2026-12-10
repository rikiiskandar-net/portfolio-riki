import Link from 'next/link';
import {
  Eye,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  Mail,
  Plus,
} from 'lucide-react';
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
    { label: 'Total Projects', value: projectsRes.count ?? 0, icon: FolderKanban, color: 'text-[#22D3EE] bg-[#22D3EE]/10' },
    { label: 'Journal Entries', value: journalRes.count ?? 0, icon: FileText, color: 'text-emerald-400 bg-emerald-400/10' },
    { label: 'Recent Messages', value: messages.length, icon: Mail, color: 'text-[#F43F5E] bg-[#F43F5E]/10' },
    { label: 'Tracked Views', value: analyticsRes.count ?? 0, icon: Eye, color: 'text-amber-400 bg-amber-400/10' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Manage your portfolio, media, journal, and site identity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/admin/projects"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#22D3EE] px-4 py-2 text-xs font-semibold text-[#0B1120] transition-opacity hover:opacity-90"
          >
            <Plus className="h-3.5 w-3.5" /> New Project
          </Link>
          <Link
            href="/admin/media"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#22D3EE]/40"
          >
            <ImageIcon className="h-3.5 w-3.5 text-[#22D3EE]" /> Upload Media
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-400">{stat.label}</p>
                <span className={`rounded-lg p-2 ${stat.color}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400">
            Recent Contact Messages
          </h2>
          <Link href="/admin/messages" className="text-xs text-[#22D3EE] hover:underline">
            View all →
          </Link>
        </div>

        {messages.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center text-sm text-slate-400">
            No messages received yet.
          </div>
        ) : (
          <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
            {messages.map((msg) => (
              <div key={msg.id} className="space-y-1 p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-white">
                    {msg.name} ({msg.email})
                  </span>
                  <span className="font-mono text-slate-500">
                    {new Date(msg.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-300">{msg.subject}</p>
                <p className="text-xs text-slate-400">{msg.message}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
