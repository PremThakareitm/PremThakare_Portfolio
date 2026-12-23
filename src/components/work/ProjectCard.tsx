import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { ProjectCover } from "@/components/work/ProjectCover";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.slug }}
      viewTransition
      className="group card-surface flex h-full flex-col overflow-hidden rounded-[28px] hover:-translate-y-1 hover:shadow-lift"
    >
      <div style={{ viewTransitionName: `cover-${project.slug}` }}>
        <ProjectCover project={project} className="aspect-16/10" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="display text-2xl text-foreground sm:text-3xl">{project.title}</h3>
          {project.year ? (
            <span className="text-xs text-muted-foreground">{project.year}</span>
          ) : null}
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{project.category}</p>
        <p className="mt-4 text-sm leading-relaxed text-foreground/85">{project.description}</p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <ul className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-hairline px-3 py-1 text-[0.7rem] text-muted-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
          <ArrowUpRight className="size-4 shrink-0 text-foreground transition-transform duration-500 ease-[var(--ease-premium)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}
