import { createClient } from '@/lib/supabase/server';
import { createSocialAction, deleteSocialAction } from '../actions';

interface SocialRow {
  id: string;
  name: string;
  username: string;
  followers: string;
  url: string;
}

export default async function AdminSocialsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('sosial_media')
    .select('*')
    .order('created_at', { ascending: false });

  const socials = (data ?? []) as SocialRow[];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Social Media
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Kelola kartu profil social media yang tampil di halaman utama.
        </p>
      </div>

      <form
        action={createSocialAction}
        className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6"
      >
        <h2 className="text-xs font-mono uppercase tracking-widest text-[#22D3EE]">
          Tambah Social Media
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <input
            name="name"
            required
            placeholder="Platform (misal: Instagram)"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
          />
          <input
            name="username"
            required
            placeholder="@username"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
          />
          <input
            name="followers"
            defaultValue="1.2K"
            placeholder="Followers (misal: 12.8K)"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            name="url"
            required
            placeholder="https://instagram.com/..."
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
          />
          <input
            name="color"
            defaultValue="#e1306c"
            placeholder="#e1306c"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
          />
        </div>
        <input type="hidden" name="platform" value="social" />
        <button
          type="submit"
          className="rounded-xl bg-[#22D3EE] px-5 py-2 text-xs font-semibold text-[#0B1120] hover:opacity-90"
        >
          Tambah Social
        </button>
      </form>

      <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
        {socials.length === 0 ? (
          <p className="p-6 text-sm text-slate-400">Belum ada social media di database.</p>
        ) : (
          socials.map((s) => (
            <div key={s.id} className="flex items-center justify-between p-4">
              <div>
                <p className="text-sm font-medium text-white">
                  {s.name} <span className="text-xs text-slate-400">({s.username})</span>
                </p>
                <p className="text-xs text-slate-400">{s.followers} · {s.url}</p>
              </div>
              <form action={deleteSocialAction.bind(null, s.id)}>
                <button type="submit" className="text-xs text-rose-400">Hapus</button>
              </form>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
