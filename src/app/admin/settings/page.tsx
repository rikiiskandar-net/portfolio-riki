import { getSiteSettings } from '@/lib/data/portfolio';
import { updateSettingsAction } from '../actions';

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-white">
          Site Settings & SEO
        </h1>
        <p className="mt-1 text-xs text-neutral-500">
          Update your public identity, contact info, and global metadata.
        </p>
      </div>

      <form
        action={updateSettingsAction}
        className="max-w-2xl space-y-5 rounded-2xl border border-white/10 bg-white/[0.02] p-6"
      >
        <input type="hidden" name="id" value={settings.id} />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-400">Owner Name</label>
            <input
              name="owner_name"
              defaultValue={settings.owner_name}
              required
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-white/30 focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-400">Location</label>
            <input
              name="location"
              defaultValue={settings.location ?? ''}
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-white/30 focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-neutral-400">Headline</label>
          <input
            name="headline"
            defaultValue={settings.headline}
            required
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-white/30 focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-neutral-400">Bio</label>
          <textarea
            name="bio"
            rows={3}
            defaultValue={settings.bio}
            required
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-white/30 focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-400">Email</label>
            <input
              name="email"
              type="email"
              defaultValue={settings.email}
              required
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-white/30 focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-neutral-400">GitHub URL</label>
            <input
              name="github_url"
              defaultValue={settings.github_url ?? ''}
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-white/30 focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5 border-t border-white/10 pt-4">
          <label className="text-xs font-mono text-neutral-400">SEO Title</label>
          <input
            name="seo_title"
            defaultValue={settings.seo_title}
            required
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-white/30 focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-neutral-400">SEO Description</label>
          <textarea
            name="seo_description"
            rows={2}
            defaultValue={settings.seo_description}
            required
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-white/30 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="rounded-full bg-white px-6 py-2.5 text-xs font-medium text-neutral-950 transition-opacity hover:opacity-90"
        >
          Save Settings
        </button>
      </form>
    </div>
  );
}
