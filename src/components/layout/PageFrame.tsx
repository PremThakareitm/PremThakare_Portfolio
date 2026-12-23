import { type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteNav } from "@/components/navigation/SiteNav";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function PageFrame({ children, className }: { children: ReactNode; className?: string }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname.replace(/\/$/, "") });
  const next = site.next.find((n) => n.from === pathname);

  return (
    <div className={cn("relative min-h-screen", className)}>
      <SiteNav />
      <div id="main-content" tabIndex={-1}>
        {children}
      </div>
      {next ? (
        <nav aria-label="Continue" className="px-4 pb-24 sm:px-8">
          <Link
            to={next.to}
            className="group mx-auto flex max-w-[1200px] items-end justify-between gap-6 border-t border-hairline pt-8"
          >
            <span>
              <span className="text-sm text-muted-foreground">{next.label}</span>
              <span className="display mt-2 block text-4xl text-foreground sm:text-6xl">
                {next.title}
              </span>
            </span>
            <ArrowRight className="mb-2 size-7 shrink-0 text-foreground transition-transform duration-500 ease-[var(--ease-premium)] group-hover:translate-x-2 sm:size-9" />
          </Link>
        </nav>
      ) : null}
      <SiteFooter />
    </div>
  );
}
