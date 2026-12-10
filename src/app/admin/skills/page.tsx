import { createClient } from '@/lib/supabase/server';
import {
  createExperienceAction,
  createSkillAction,
  deleteExperienceAction,
  deleteSkillAction,
} from '../actions';

interface SkillRow {
  id: string;
  name: string;
  level: number;
  color: string;
}

interface ExpRow {
  id: string;
  role: string;
  place: string;
  period: string;
}

export default async function AdminSkillsPage() {
  const supabase = await createClient();
  const [skillsRes, expRes] = await Promise.all([
    supabase.from('keahlian').select('*').order('created_at', { ascending: false }),
    supabase.from('pengalaman').select('*').order('created_at', { ascending: false }),
  ]);

  const skills = (skillsRes.data ?? []) as SkillRow[];
  const exps = (expRes.data ?? []) as ExpRow[];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Skills & Journey
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Kelola daftar keahlian dan riwayat pengalaman Anda.
        </p>
      </div>

      {/* Skills */}
      <section className="space-y-4">
        <form
          action={createSkillAction}
          className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6"
        >
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#22D3EE]">
            Tambah Skill
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <input
              name="name"
              required
              placeholder="Nama Skill (misal: Next.js)"
              className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
            />
            <input
              name="level"
              type="number"
              min={1}
              max={100}
              defaultValue={85}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
            />
            <input
              name="color"
              defaultValue="#4285f4"
              placeholder="#4285f4"
              className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-[#22D3EE] px-5 py-2 text-xs font-semibold text-[#0B1120] hover:opacity-90"
          >
            Tambah Skill
          </button>
        </form>

        <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
          {skills.length === 0 ? (
            <p className="p-5 text-sm text-slate-400">Belum ada skill di database.</p>
          ) : (
            skills.map((s) => (
              <div key={s.id} className="flex items-center justify-between p-4">
                <span className="text-sm text-white">
                  {s.name} <span className="text-xs text-slate-400">({s.level}%)</span>
                </span>
                <form action={deleteSkillAction.bind(null, s.id)}>
                  <button type="submit" className="text-xs text-rose-400">Hapus</button>
                </form>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Experiences */}
      <section className="space-y-4">
        <form
          action={createExperienceAction}
          className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6"
        >
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#F43F5E]">
            Tambah Pengalaman
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <input
              name="role"
              required
              placeholder="Peran / Jabatan"
              className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
            />
            <input
              name="place"
              required
              placeholder="Perusahaan / Studio"
              className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
            />
            <input
              name="period"
              required
              placeholder="2024 — sekarang"
              className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
            />
          </div>
          <input
            name="description"
            placeholder="Deskripsi singkat"
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white focus:border-[#22D3EE] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#F43F5E] px-5 py-2 text-xs font-semibold text-white hover:opacity-90"
          >
            Tambah Pengalaman
          </button>
        </form>

        <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
          {exps.length === 0 ? (
            <p className="p-5 text-sm text-slate-400">Belum ada pengalaman di database.</p>
          ) : (
            exps.map((e) => (
              <div key={e.id} className="flex items-center justify-between p-4">
                <div>
                  <p className="text-sm font-medium text-white">{e.role}</p>
                  <p className="text-xs text-slate-400">{e.place} · {e.period}</p>
                </div>
                <form action={deleteExperienceAction.bind(null, e.id)}>
                  <button type="submit" className="text-xs text-rose-400">Hapus</button>
                </form>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
