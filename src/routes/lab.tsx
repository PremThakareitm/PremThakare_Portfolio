import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageFrame } from "@/components/layout/PageFrame";
import { Reveal } from "@/components/motion/Reveal";
import { Lens } from "@/components/system/Lens";
import { lab } from "@/data/lab";
import { site } from "@/data/site";

export const Route = createFileRoute("/lab")({
  head: () => ({
    meta: [
      { title: `Lab — ${site.name}` },
      {
        name: "description",
        content:
          "Ongoing experiments in AI automation, local LLMs, Playwright workflows, and interface motion by Prem Thakare.",
      },
      { property: "og:title", content: `Lab — ${site.name}` },
      {
        property: "og:description",
        content: "Experiments and prototypes in AI automation, local LLMs, and interface motion.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LabPage,
});

function LabPage() {
  return (
    <PageFrame>
      <main className="mx-auto max-w-[1264px] px-4 pb-24 pt-28 sm:px-8 sm:pt-40">
        <Reveal>
          <p className="label-xs text-muted-foreground">Lab</p>
          <h1 className="display mt-4 max-w-2xl text-4xl text-foreground sm:text-6xl">
            {site.lab.heading}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            <Lens simple={site.lab.simple} technical={site.lab.technical} />
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lab.map((entry, i) => (
            <Reveal
              as="li"
              key={entry.title}
              delay={i * 0.05}
              className="card-surface flex flex-col rounded-[28px] p-6"
            >
              <span className="w-fit rounded-full border border-hairline px-3 py-1 text-xs text-foreground/85">
                {entry.state}
              </span>
              <h2 className="display mt-4 text-2xl text-foreground">{entry.title}</h2>
              <p className="mt-1 text-xs text-muted-foreground">{entry.category}</p>
              <p className="mt-4 text-sm leading-relaxed text-foreground/85">
                <Lens simple={entry.plain} technical={entry.note} />
              </p>
              {entry.project ? (
                <Link
                  to="/work/$slug"
                  params={{ slug: entry.project }}
                  className="mt-auto inline-flex min-h-11 items-center gap-2 pt-4 text-sm font-medium text-foreground hover:underline"
                >
                  See the related project <ArrowRight className="size-4" />
                </Link>
              ) : null}
            </Reveal>
          ))}
        </ul>
      </main>
    </PageFrame>
  );
}
