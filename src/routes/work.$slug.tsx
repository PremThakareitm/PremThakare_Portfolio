import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PageFrame } from "@/components/layout/PageFrame";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCover } from "@/components/work/ProjectCover";
import { Lens } from "@/components/system/Lens";
import { ProjectFlow } from "@/components/work/ProjectFlow";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { useExperience } from "@/hooks/useExperience";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { slug: project.slug };
  },
  head: ({ loaderData }) => {
    const project = loaderData ? projects.find((p) => p.slug === loaderData.slug) : undefined;
    if (!project) {
      return {
        meta: [
          { title: `Project not found — ${site.name}` },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${project.title} — ${site.name}`;
    return {
      meta: [
        { title },
        { name: "description", content: project.description },
        { property: "og:title", content: title },
        { property: "og:description", content: project.description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProjectRoom,
  notFoundComponent: ProjectNotFound,
  errorComponent: ProjectNotFound,
});

function ProjectNotFound() {
  return (
    <PageFrame>
      <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-5 sm:px-8">
        <h1 className="display text-4xl text-foreground">Project not found</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          There's no project at this address. All of them are on the Work page.
        </p>
        <Link
          to="/work"
          className="mt-8 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-foreground px-6 text-sm text-background"
        >
          <ArrowLeft className="size-4" /> All work
        </Link>
      </main>
    </PageFrame>
  );
}

function ProjectRoom() {
  const { slug } = Route.useLoaderData();
  const reduce = useReducedMotion();
  const { lens } = useExperience();
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 140]);
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  if (!project || !next) return <ProjectNotFound />;

  const { plain } = project;
  const simple = lens === "simple";
  const stats = (simple && plain.stats) || project.stats;

  return (
    <PageFrame>
      <main key={slug} data-tone={project.tone} className="pb-24">
        <header className="relative isolate flex min-h-[78svh] flex-col justify-end overflow-hidden text-foreground">
          <motion.div
            style={{ y: drift, viewTransitionName: `cover-${slug}` }}
            className="absolute inset-0 -z-10"
          >
            <ProjectCover
              project={project}
              className="size-full max-lg:[&_.project-art]:h-3/5 lg:[&_.project-art]:translate-x-[20%]"
            />
          </motion.div>
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/55 to-transparent" />

          <div className="mx-auto w-full max-w-[1264px] px-4 pb-10 pt-28 sm:px-8 sm:pb-14">
            <Link
              to="/work"
              viewTransition
              className="inline-flex min-h-11 items-center gap-2 text-sm text-foreground/85 transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" /> All work
            </Link>
            <p className="mt-6 text-sm text-foreground/80">{project.category}</p>
            <h1 className="display mt-2 text-balance text-5xl sm:text-7xl lg:text-8xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/90 sm:text-lg">
              {project.description}
            </p>
            {project.links?.length ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.map((l, i) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      "group inline-flex min-h-11 items-center gap-2 rounded-full px-6 text-sm font-medium transition-colors duration-300",
                      i === 0
                        ? "bg-foreground text-background hover:bg-foreground/85"
                        : "border border-foreground/40 bg-background/40 hover:bg-foreground/10",
                    )}
                  >
                    {l.label}
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </header>

        <div className="mx-auto max-w-[1264px] px-4 sm:px-8">
          {stats?.length ? (
            <dl className="grid grid-cols-2 gap-x-6 border-b border-hairline lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse justify-end py-7 sm:py-9">
                  <dt className="mt-2 text-sm text-muted-foreground">{stat.label}</dt>
                  <dd className="display text-3xl text-foreground sm:text-5xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          <section className="mt-14 grid gap-10 sm:mt-20 lg:grid-cols-[1fr_300px] lg:gap-16">
            <div>
              <p className="display max-w-3xl text-2xl leading-snug text-foreground sm:text-4xl sm:leading-tight">
                <Lens simple={plain.overview} technical={project.overview} />
              </p>
              <h2 className="mt-12 text-lg font-medium text-foreground">The problem</h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                <Lens simple={plain.problem ?? project.problem} technical={project.problem} />
              </p>
            </div>
            <aside className="card-surface h-fit rounded-[24px] p-6">
              <dl className="grid gap-5">
                <Meta term="Role" value={project.role} />
                {project.year ? <Meta term="Year" value={project.year} /> : null}
                {project.status ? <Meta term="Status" value={project.status} /> : null}
                <div>
                  <dt className="text-xs text-muted-foreground">Built with</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-hairline px-3 py-1 text-xs text-foreground/85"
                      >
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </aside>
          </section>

          <section className="card-surface mt-14 rounded-[32px] p-6 sm:mt-20 sm:p-10">
            <h2 className="display text-3xl text-foreground sm:text-4xl">How it works</h2>
            <p className="mb-10 mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
              <Lens simple={plain.how} technical={project.architecture} />
            </p>
            <ProjectFlow steps={project.flow} />
          </section>

          <section className="mt-14 grid gap-10 sm:mt-20 lg:grid-cols-[300px_1fr] lg:gap-16">
            <div>
              <h2 className="display text-3xl text-foreground sm:text-4xl">What I built</h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="rounded-full px-3 py-1.5 text-xs text-foreground"
                    style={{ background: "color-mix(in oklab, var(--tone) 20%, transparent)" }}
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <ul>
              {(simple ? plain.built : project.implementation).map((item) => (
                <li
                  key={item}
                  className="flex gap-4 border-t border-hairline py-4 text-base leading-relaxed text-foreground/90"
                >
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-[var(--tone)]" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <Reveal className="mt-14 sm:mt-20">
            <h2 className="text-lg font-medium text-foreground">The result</h2>
            <p className="display mt-3 max-w-4xl text-2xl leading-snug text-foreground sm:text-4xl sm:leading-tight">
              <Lens simple={plain.outcome} technical={project.outcome} />
            </p>
          </Reveal>

          <Link
            to="/work/$slug"
            params={{ slug: next.slug }}
            viewTransition
            className="group relative isolate mt-16 flex min-h-64 flex-col justify-end overflow-hidden rounded-[32px] p-7 text-foreground sm:mt-24 sm:min-h-80 sm:p-10"
          >
            <div
              className="absolute inset-0 -z-10"
              style={{ viewTransitionName: `cover-${next.slug}` }}
            >
              <ProjectCover project={next} className="size-full" />
            </div>
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-background to-transparent" />
            <span className="text-sm text-foreground/80">Next project</span>
            <span className="display mt-2 flex items-center justify-between gap-4 text-4xl sm:text-6xl">
              {next.title}
              <ArrowRight className="size-7 shrink-0 transition-transform duration-500 ease-[var(--ease-premium)] group-hover:translate-x-2 sm:size-9" />
            </span>
          </Link>
        </div>
      </main>
    </PageFrame>
  );
}

function Meta({ term, value }: { term: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{term}</dt>
      <dd className="mt-1 text-sm text-foreground">{value}</dd>
    </div>
  );
}
