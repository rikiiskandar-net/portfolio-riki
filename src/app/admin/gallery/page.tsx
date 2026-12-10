import { createClient } from '@/lib/supabase/server';
import { createGalleryAction, deleteGalleryAction } from '../actions';

interface GalleryRow {
  id: string;
  caption: string;
  image_url: string;
}

export default async function AdminGalleryPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('galeri')
    .select('*')
    .order('created_at', { ascending: false });

  const items = (data ?? []) as GalleryRow[];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Gallery
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Kelola foto-foto yang tampil di marquee slide halaman utama.
        </p>
      </div>

      <form
        action={createGalleryAction}
        className="max-w-2xl space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6"
      >
        <h2 className="text-xs font-mono uppercase tracking-widest text-[#22D3EE]">
          Tambah Foto Galeri
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            name="caption"
            required
            placeholder="Caption (misal: Workspace)"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
          />
          <input
            name="image_url"
            placeholder="URL Gambar (opsional)"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="rounded-xl bg-[#22D3EE] px-5 py-2 text-xs font-semibold text-[#0B1120] hover:opacity-90"
        >
          Tambah ke Galeri
        </button>
      </form>

      <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
        {items.length === 0 ? (
          <p className="p-6 text-sm text-slate-400">Belum ada foto galeri di database.</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4">
              <div>
                <p className="text-sm font-medium text-white">{item.caption}</p>
                <p className="text-xs font-mono text-slate-400">{item.image_url || 'Placeholder'}</p>
              </div>
              <form action={deleteGalleryAction.bind(null, item.id)}>
                <button type="submit" className="text-xs text-rose-400 hover:text-rose-300">
                  Hapus
                </button>
              </form>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
