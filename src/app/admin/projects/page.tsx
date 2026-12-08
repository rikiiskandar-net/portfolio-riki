import { createClient } from '@/lib/supabase/server';
import type { Project } from '@/types/database';
import { createProjectAction, deleteProjectAction } from '../actions';

export default async function AdminProjectsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('proyek')
    .select('*')
    .order('created_at', { ascending: false });

  const projects = (data ?? []) as Project[];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-white">
          Manage Projects
        </h1>
        <p className="mt-1 text-xs text-neutral-500">
          Add or remove projects and experiments.
        </p>
      </div>

      <form
        action={createProjectAction}
        className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6"
      >
        <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-400">
          New Project
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <input
            name="title"
            required
            placeholder="Project Title"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white placeholder:text-neutral-600 focus:border-white/30 focus:outline-none"
          />
          <input
            name="slug"
            required
            placeholder="slug-url"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white placeholder:text-neutral-600 focus:border-white/30 focus:outline-none"
          />
        </div>

        <input
          name="summary"
          required
          placeholder="Short summary"
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white placeholder:text-neutral-600 focus:border-white/30 focus:outline-none"
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <select
            name="category"
            defaultValue="project"
            className="rounded-xl border border-white/10 bg-neutral-900 px-3.5 py-2 text-sm text-white focus:border-white/30 focus:outline-none"
          >
            <option value="project">Project</option>
            <option value="experiment">Experiment</option>
          </select>
          <select
            name="status"
            defaultValue="published"
            className="rounded-xl border border-white/10 bg-neutral-900 px-3.5 py-2 text-sm text-white focus:border-white/30 focus:outline-none"
          >
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
          <input
            name="tech_stack"
            placeholder="Next.js, TypeScript, Supabase"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white placeholder:text-neutral-600 focus:border-white/30 focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <input
            name="live_url"
            placeholder="Live URL (optional)"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white placeholder:text-neutral-600 focus:border-white/30 focus:outline-none"
          />
          <input
            name="repo_url"
            placeholder="Repo URL (optional)"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white placeholder:text-neutral-600 focus:border-white/30 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="rounded-full bg-white px-5 py-2 text-xs font-medium text-neutral-950 transition-opacity hover:opacity-90"
        >
          Create Project
        </button>
      </form>

      <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
        {projects.length === 0 ? (
          <p className="p-6 text-sm text-neutral-500">No projects yet.</p>
        ) : (
          projects.map((project) => (
            <div
              key={project.id}
              className="flex items-center justify-between gap-4 p-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-white">
                    {project.title}
                  </span>
                  <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-mono uppercase text-neutral-400">
                    {project.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-neutral-500">{project.summary}</p>
              </div>

              <form action={deleteProjectAction.bind(null, project.id)}>
                <button
                  type="submit"
                  className="text-xs text-red-400 transition-colors hover:text-red-300"
                >
                  Delete
                </button>
              </form>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
