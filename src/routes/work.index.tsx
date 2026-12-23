import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PageFrame } from "@/components/layout/PageFrame";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/work/ProjectCard";
import { projects, projectTypes, type ProjectType } from "@/data/projects";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/work/")({
  validateSearch: (search: Record<string, unknown>): { type?: ProjectType | undefined } => ({
    type: projectTypes.find((t) => t.value === search["type"])?.value,
  }),
  head: () => ({
    meta: [
      { title: `Work — ${site.name}` },
      {
        name: "description",
        content:
          "Selected products and systems built by Prem Thakare across full-stack, AI automation, and cloud engineering.",
      },
      { property: "og:title", content: `Work — ${site.name}` },
      {
        property: "og:description",
        content: "Selected products and systems: platforms, AI features, and cloud delivery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkPage,
});

const filters = [{ value: undefined, label: "All" }, ...projectTypes];

function WorkPage() {
  const { type } = Route.useSearch();
  const reduce = useReducedMotion();
  const shown = projects.filter((p) => !type || p.types.includes(type));

  return (
    <PageFrame>
      <main className="mx-auto max-w-[1400px] px-4 pb-24 pt-28 sm:px-8 sm:pt-40">
        <Reveal>
          <p className="label-xs text-muted-foreground">Selected work</p>
          <h1 className="display mt-4 max-w-3xl text-4xl text-foreground sm:text-6xl">
            {site.rooms.heading}
          </h1>
          <p className="mt-5 max-w-xl text-sm text-muted-foreground">{site.rooms.subheading}</p>
        </Reveal>

        <nav aria-label="Filter projects" className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = f.value === type;
            const count = projects.filter((p) => !f.value || p.types.includes(f.value)).length;
            return (
              <Link
                key={f.label}
                to="/work"
                search={f.value ? { type: f.value } : {}}
                resetScroll={false}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "relative isolate inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm transition-colors duration-300",
                  active ? "text-background" : "glass text-foreground",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="work-filter"
                    className="absolute inset-0 -z-10 rounded-full bg-foreground"
                    transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                  />
                ) : null}
                {f.label}
                <span className="opacity-60">{count}</span>
              </Link>
            );
          })}
        </nav>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((project) => (
              <motion.li
                key={project.slug}
                layout={!reduce}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </main>
    </PageFrame>
  );
}
