import { MediaPlaceholder } from "@/components/media/MediaPlaceholder";
import { ProjectArt } from "@/components/work/ProjectArt";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  if (project.media.kind === "art") {
    return (
      <div data-tone={project.media.tone} className={cn("art-stage overflow-hidden", className)}>
        <ProjectArt slug={project.slug} />
      </div>
    );
  }
  return (
    <MediaPlaceholder
      kind="image"
      src={project.media.src ?? null}
      {...(project.media.tone ? { tone: project.media.tone } : {})}
      {...(className ? { className } : {})}
      animated={false}
    />
  );
}
