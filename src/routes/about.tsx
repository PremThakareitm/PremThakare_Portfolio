import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageFrame } from "@/components/layout/PageFrame";
import { Reveal } from "@/components/motion/Reveal";
import { certifications, education, experience, interests, languages } from "@/data/experience";
import { skills } from "@/data/skills";
import { Lens } from "@/components/system/Lens";
import { useExperience } from "@/hooks/useExperience";
import { ResumePreview } from "@/components/system/ResumePreview";
import { GithubStrip } from "@/components/system/GithubStrip";
import { site } from "@/data/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About — ${site.name}` },
      {
        name: "description",
        content: "Who Prem Thakare is, where he has worked and studied, and the tools he uses.",
      },
      { property: "og:title", content: `About — ${site.name}` },
      {
        property: "og:description",
        content: "Experience, education, and the tools behind the work.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { lens } = useExperience();
  return (
    <PageFrame>
      <main className="mx-auto max-w-[1264px] px-4 pb-24 pt-28 sm:px-8 sm:pt-40">
        <Reveal>
          <p className="label-xs text-muted-foreground">About</p>
          <h1 className="display mt-4 max-w-3xl text-4xl leading-tight text-foreground sm:text-6xl">
            <Lens simple={site.about.simple} technical={site.about.technical} />
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
            <Lens simple={site.about.bodySimple} technical={site.about.bodyTechnical} />
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ResumePreview />
            <a
              href={site.resume}
              download
              className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-6 text-sm text-foreground"
            >
              Download resume
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </Reveal>

        <section className="mt-20">
          <h2 className="display text-3xl text-foreground sm:text-4xl">Where I've worked</h2>
          <ul className="mt-6 flex flex-col">
            {experience.map((item, i) => (
              <Reveal
                as="li"
                key={item.org}
                delay={i * 0.06}
                className="border-t border-hairline py-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-lg text-foreground">{item.role}</h3>
                  <span className="text-sm text-muted-foreground">{item.period}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.org}, {item.location}
                </p>
                {item.detail ? (
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-foreground/85">
                    <Lens simple={item.plain ?? item.detail} technical={item.detail} />
                  </p>
                ) : null}
                {lens === "technical" && item.highlights?.length ? (
                  <ul className="mt-4 max-w-2xl space-y-2 pl-5">
                    {item.highlights.map((line) => (
                      <li
                        key={line}
                        className="text-sm leading-relaxed text-muted-foreground list-disc marker:text-foreground/40"
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Reveal>
            ))}
          </ul>
        </section>

        <section className="mt-20">
          <h2 className="display text-3xl text-foreground sm:text-4xl">Where I've studied</h2>
          <ul className="mt-6 flex flex-col">
            {education.map((item, i) => (
              <Reveal
                as="li"
                key={`${item.org}-${item.role}`}
                delay={i * 0.05}
                className="border-t border-hairline py-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-lg text-foreground">{item.role}</h3>
                  <span className="text-sm text-muted-foreground">{item.period}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.org}, {item.location}
                </p>
              </Reveal>
            ))}
          </ul>
        </section>

        <section className="mt-20">
          <h2 className="display text-3xl text-foreground sm:text-4xl">What I work with</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((cluster, i) => (
              <Reveal
                key={cluster.label}
                delay={i * 0.04}
                className="glass rounded-[24px] border border-hairline p-5"
              >
                <h3 className="text-base font-medium text-foreground">{cluster.label}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{cluster.plain}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {cluster.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-hairline px-3 py-1 text-[0.7rem] text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-20 grid gap-5 sm:grid-cols-2">
          <Reveal className="glass rounded-[24px] p-6">
            <h2 className="text-lg font-medium text-foreground">Certifications</h2>
            <ul className="mt-4 space-y-3">
              {certifications.map((item) => (
                <li key={item} className="text-sm text-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="glass rounded-[24px] p-6">
            <h2 className="text-lg font-medium text-foreground">Languages</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {languages.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-hairline px-3 py-1 text-[0.72rem] text-foreground/85"
                >
                  {item}
                </li>
              ))}
            </ul>
            <h2 className="mt-8 text-lg font-medium text-foreground">Interests</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {interests.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-hairline px-3 py-1 text-[0.72rem] text-muted-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section className="mt-20">
          <h2 className="display text-3xl text-foreground sm:text-4xl">My code</h2>
          <div className="mt-6">
            <GithubStrip />
          </div>
        </section>
      </main>
    </PageFrame>
  );
}
