import { createClient } from '@/lib/supabase/server';
import type { ContactMessage } from '@/types/database';

export default async function AdminMessagesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('pesan_kontak')
    .select('*')
    .order('created_at', { ascending: false });

  const messages = (data ?? []) as ContactMessage[];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Messages
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Inquiries submitted from your public Contact page.
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center text-sm text-slate-400">
          No messages yet.
        </div>
      ) : (
        <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
          {messages.map((msg) => (
            <div key={msg.id} className="space-y-1.5 p-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white">
                  {msg.name}{' '}
                  <span className="font-normal text-slate-400">({msg.email})</span>
                </span>
                <span className="font-mono text-slate-500">
                  {new Date(msg.created_at).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm font-medium text-[#22D3EE]">{msg.subject}</p>
              <p className="text-xs leading-relaxed text-slate-300">{msg.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
