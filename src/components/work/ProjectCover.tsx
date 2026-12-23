import { ProjectArt } from "@/components/work/ProjectArt";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  return (
    <div data-tone={project.tone} className={cn("art-stage overflow-hidden", className)}>
      <ProjectArt slug={project.slug} />
    </div>
  );
}
