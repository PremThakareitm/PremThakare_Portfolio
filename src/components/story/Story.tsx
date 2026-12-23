import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { StoryCanvas } from "@/components/story/StoryCanvas";
import { Lens } from "@/components/system/Lens";
import { story } from "@/data/story";

export function Story() {
  const section = useRef<HTMLElement>(null);
  return (
    <section
      id="story"
      ref={section}
      aria-label="How an idea becomes something people use"
      className="relative"
    >
      <StoryCanvas section={section} />
      <ol className="relative -mt-[100svh]">
        {story.map((chapter, i) => (
          <li
            key={chapter.title}
            className="flex min-h-svh items-end px-4 pb-24 sm:px-8 lg:items-center lg:pb-0"
          >
            <div className="mx-auto w-full max-w-[1200px]">
              <Reveal className="card-surface rounded-[28px] p-6 sm:p-8 lg:max-w-[500px]">
                <p className="text-sm text-muted-foreground">
                  Part {i + 1} of {story.length}
                </p>
                <h2 className="display mt-3 text-4xl text-foreground sm:text-5xl">
                  {chapter.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-foreground/85 sm:text-lg">
                  <Lens simple={chapter.simple} technical={chapter.technical} />
                </p>
                {i === story.length - 1 ? (
                  <Link
                    to="/work/$slug"
                    params={{ slug: "campuspe" }}
                    className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background"
                  >
                    See the CampusPe project <ArrowRight className="size-4" />
                  </Link>
                ) : null}
              </Reveal>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
