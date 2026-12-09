import { ArrowUpRight } from 'lucide-react';
import { getPublishedProjects } from '@/lib/data/portfolio';
import { FadeIn } from '@/components/motion/FadeIn';

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <FadeIn>
        <div className="space-y-3 border-b border-black/[0.08] pb-8">
          <h1 className="text-3xl font-medium tracking-tight text-[#111111]">
            Projects & Experiments
          </h1>
          <p className="text-sm text-[#555555]">
            Selected production systems, digital products, and interface experiments.
          </p>
        </div>
      </FadeIn>

      <div className="mt-12 space-y-6">
        {projects.length === 0 ? (
          <p className="text-sm text-[#666666]">
            No published projects or experiments yet.
          </p>
        ) : (
          projects.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.05}>
              <article
                id={project.slug}
                className="rounded-2xl border border-black/[0.08] bg-white p-6 transition-colors hover:border-black/20"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-black/10 px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-wider text-[#666666]">
                    {project.category}
                  </span>
                  <div className="flex items-center gap-4 text-xs">
                    {project.repo_url && (
                      <a
                        href={project.repo_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#666666] hover:text-[#111111]"
                      >
                        Source <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#111111] hover:underline"
                      >
                        Live <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>

                <h2 className="mt-4 text-xl font-medium text-[#111111]">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                  {project.description ?? project.summary}
                </p>

                {project.tech_stack.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech_stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-neutral-100 px-2 py-1 text-[11px] font-mono text-[#444444]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </FadeIn>
          ))
        )}
      </div>
    </div>
  );
}
