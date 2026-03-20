import { ExternalArrowIcon } from "@/components/ui/icons";
import type { Project } from "@/lib/site";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="surface group rounded-[2rem] p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-300/30">
      <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[linear-gradient(135deg,rgba(8,47,73,0.9),rgba(15,23,42,0.82),rgba(2,6,23,0.98))] p-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(125,211,252,0.22),transparent_42%)]" />
        <div className="relative">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-sky-200/80">
            {project.category}
          </p>
          <p className="mt-8 text-[0.72rem] uppercase tracking-[0.3em] text-slate-400">
            Project preview
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-slate-50">
            {project.previewLabel}
          </p>
          <p className="mt-6 max-w-xs text-sm leading-7 text-slate-300">
            {project.previewDescription}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-2xl font-semibold tracking-[-0.04em] text-slate-50">
          {project.title}
        </h3>
        <p className="mt-4 text-sm leading-7 text-slate-300">{project.description}</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-8 flex items-center gap-4 text-sm font-semibold">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-slate-50 transition duration-300 hover:text-sky-200"
        >
          View repository
          <ExternalArrowIcon className="h-4 w-4" />
        </a>
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-slate-400 transition duration-300 hover:text-sky-200"
          >
            Open demo
            <ExternalArrowIcon className="h-4 w-4" />
          </a>
        ) : null}
      </div>
    </article>
  );
}
