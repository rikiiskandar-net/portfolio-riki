import { createClient } from '@/lib/supabase/server';
import type { MediaAsset } from '@/types/database';
import { MediaUploader } from '@/components/admin/MediaUploader';

export default async function AdminMediaPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('media')
    .select('*')
    .order('created_at', { ascending: false });

  const assets = (data ?? []) as MediaAsset[];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Media Library
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Upload & crop gambar untuk Hero PNG, Gallery, dan Cover Proyek.
        </p>
      </div>

      <MediaUploader />

      {assets.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-10 text-center">
          <p className="text-sm font-medium text-white">Belum ada media</p>
          <p className="mt-1 text-xs text-slate-400">
            Upload gambar pertama Anda di atas.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-3">
          {assets.map((asset) => (
            <div
              key={asset.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-3"
            >
              <img
                src={asset.public_url}
                alt={asset.file_name}
                className="mb-3 aspect-video w-full rounded-xl object-cover"
              />
              <p className="truncate text-xs font-medium text-white">
                {asset.file_name}
              </p>
              <input
                readOnly
                value={asset.public_url}
                className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-mono text-slate-300"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
