import { getSiteSettings } from '@/lib/data/portfolio';
import { updateHeroAction } from '../actions';

export default async function AdminHeroPage() {
  const settings = await getSiteSettings();
  const s = settings as typeof settings & { status_text?: string; hero_image_url?: string };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Hero & Profile
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Atur nama, headline, status pill, lokasi, dan URL foto PNG tanpa background.
        </p>
      </div>

      <form
        action={updateHeroAction}
        className="max-w-2xl space-y-5 rounded-2xl border border-white/10 bg-white/[0.02] p-6"
      >
        <input type="hidden" name="id" value={settings.id} />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">Nama Lengkap</label>
            <input
              name="owner_name"
              defaultValue={settings.owner_name}
              required
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">Lokasi</label>
            <input
              name="location"
              defaultValue={settings.location ?? ''}
              placeholder="Jakarta, ID"
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400">Headline Hero</label>
          <input
            name="headline"
            defaultValue={settings.headline}
            required
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400">Status Pill</label>
          <input
            name="status_text"
            defaultValue={s.status_text ?? 'Available for work'}
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400">URL Foto Hero (PNG Transparan)</label>
          <input
            name="hero_image_url"
            defaultValue={s.hero_image_url ?? ''}
            placeholder="https://... atau /assets/hero-placeholder.svg"
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-[#22D3EE] px-6 py-2.5 text-xs font-semibold text-[#0B1120] transition-opacity hover:opacity-90"
        >
          Simpan Hero
        </button>
      </form>
    </div>
  );
}
