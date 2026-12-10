import { createClient } from '@/lib/supabase/server';
import type { MediaAsset } from '@/types/database';

export default async function AdminMediaPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('media')
    .select('*')
    .order('created_at', { ascending: false });

  const assets = (data ?? []) as MediaAsset[];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Media Library
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Manage your portrait PNG, gallery frames, and project covers.
        </p>
      </div>

      {assets.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-10 text-center">
          <p className="text-sm font-medium text-white">No media assets yet</p>
          <p className="mt-1 text-xs text-slate-400">
            Create a public <code className="text-[#22D3EE]">media</code> bucket in Supabase Storage to start storing images.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-3">
          {assets.map((asset) => (
            <div
              key={asset.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-3"
            >
              <p className="truncate text-xs font-medium text-white">
                {asset.file_name}
              </p>
              <p className="mt-1 truncate text-[11px] font-mono text-slate-400">
                {asset.public_url}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
