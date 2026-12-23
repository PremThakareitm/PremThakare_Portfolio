import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { SiteNav } from "@/components/navigation/SiteNav";
import { Reveal } from "@/components/motion/Reveal";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Story } from "@/components/story/Story";
import { Lens } from "@/components/system/Lens";
import { ProjectCard } from "@/components/work/ProjectCard";
import { ResumePreview } from "@/components/system/ResumePreview";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: site.seo.title },
      { name: "description", content: site.seo.description },
      { property: "og:title", content: site.seo.title },
      { property: "og:description", content: site.seo.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const ease = [0.22, 1, 0.36, 1] as const;

function Home() {
  return (
    <div className="relative min-h-screen">
      <SiteNav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Story />
        <MoreProjects />
        <Paths />
      </main>
      <SiteFooter />
    </div>
  );
}

function Hero() {
  const step = (i: number) => ({
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: 0.18 + i * 0.08, ease },
  });

  return (
    <section className="relative flex min-h-[100svh] items-center px-4 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32">
      <div className="mx-auto w-full max-w-[1200px]">
        <motion.p {...step(0)} className="text-lg text-foreground">
          {site.hero.eyebrow}
        </motion.p>

        <h1
          className="display mt-6 max-w-[20ch] text-balance leading-[0.95] text-foreground"
          style={{ fontSize: "clamp(2.15rem, 9vw, 6.5rem)" }}
        >
          <Rise text={site.hero.heading[0] ?? ""} />
          <br />
          <span className="italic opacity-90">
            <Rise text={site.hero.heading[1] ?? ""} from={6} />
          </span>
        </h1>

        <motion.p
          {...step(2)}
          className="mt-7 max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg"
        >
          <Lens simple={site.hero.simple} technical={site.hero.technical} />
        </motion.p>

        <motion.div {...step(3)} className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a
            href="#story"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-transform duration-500 ease-[var(--ease-premium)] hover:scale-[1.02]"
          >
            {site.hero.primaryCta.label}
            <ArrowDown className="size-4" />
          </a>
          <Link
            to={site.hero.secondaryCta.to}
            className="glass inline-flex min-h-11 items-center justify-center rounded-full px-6 text-sm text-foreground transition-transform duration-500 ease-[var(--ease-premium)] hover:scale-[1.02]"
          >
            {site.hero.secondaryCta.label}
          </Link>
        </motion.div>

        <motion.div {...step(4)} className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3">
          <span className="flex items-center gap-2 text-sm text-foreground">
            <span
              aria-hidden
              className="size-1.5 rounded-full bg-primary motion-safe:animate-pulse"
            />
            {site.hero.availability}
          </span>
          <span className="text-sm text-muted-foreground">{site.hero.hint}</span>
        </motion.div>
      </div>
    </section>
  );
}

/** Headline words rise into place one after another. */
function Rise({ text, from = 0 }: { text: string; from?: number }) {
  return text.split(" ").map((word, i) => (
    <span key={word}>
      {i ? " " : null}
      <span className="rise">
        <span style={{ "--i": from + i } as CSSProperties}>{word}</span>
      </span>
    </span>
  ));
}

const moreSlugs = ["explaininspect-ai", "disaster-tweet-triage", "llm-inference-service"];

function MoreProjects() {
  return (
    <section className="px-4 py-20 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="display max-w-2xl text-3xl text-foreground sm:text-5xl">
              More problems, solved.
            </h2>
            <p className="mt-4 max-w-xl text-base text-muted-foreground">
              Three recent ones. The rest are on the Work page.
            </p>
          </div>
          <Link
            to="/work"
            className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-6 text-sm text-foreground"
          >
            See all projects
            <ArrowRight className="size-4" />
          </Link>
        </Reveal>
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects
            .filter((p) => moreSlugs.includes(p.slug))
            .map((project, i) => (
              <Reveal
                as="li"
                key={project.slug}
                delay={i * 0.08}
                className={cn(i === 2 && "md:max-lg:col-span-2")}
              >
                <ProjectCard project={project} />
              </Reveal>
            ))}
        </ul>
      </div>
    </section>
  );
}

const pathCard = "card-surface flex h-full flex-col rounded-[28px] p-6 sm:p-8";
const pathButton =
  "inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background";

/** The story ends by asking why the visitor came. */
function Paths() {
  return (
    <section className="px-4 pb-24 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <h2 className="display text-4xl text-foreground sm:text-6xl">What brings you here?</h2>
        </Reveal>
        <ul className="mt-10 grid gap-5 lg:grid-cols-3">
          <Reveal as="li" className={pathCard}>
            <h3 className="display text-3xl text-foreground">I'm hiring</h3>
            <p className="mb-8 mt-3 text-base leading-relaxed text-muted-foreground">
              See where I've worked and studied, what I can do, and my resume. I'm open to
              internships.
            </p>
            <div className="mt-auto flex flex-wrap gap-3">
              <Link to="/about" className={pathButton}>
                About me <ArrowRight className="size-4" />
              </Link>
              <ResumePreview />
            </div>
          </Reveal>
          <Reveal as="li" delay={0.08} className={pathCard}>
            <h3 className="display text-3xl text-foreground">I need something built</h3>
            <p className="mb-8 mt-3 text-base leading-relaxed text-muted-foreground">
              A website, an app, or a tool that takes a boring job off your hands. Tell me in your
              own words.
            </p>
            <div className="mt-auto flex flex-wrap gap-3">
              <Link to="/contact" className={pathButton}>
                Tell me about it <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal as="li" delay={0.16} className={pathCard}>
            <h3 className="display text-3xl text-foreground">I'm just curious</h3>
            <p className="mb-8 mt-3 text-base leading-relaxed text-muted-foreground">
              Look around the unfinished ideas in my lab, or read the code itself.
            </p>
            <div className="mt-auto flex flex-wrap gap-3">
              <Link to="/lab" className={pathButton}>
                Visit the lab <ArrowRight className="size-4" />
              </Link>
              <a
                href={site.contact.github}
                target="_blank"
                rel="noreferrer"
                className="glass inline-flex min-h-11 items-center rounded-full px-6 text-sm text-foreground"
              >
                GitHub
              </a>
            </div>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
