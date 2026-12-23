import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "motion/react";

import appCss from "../styles.css?url";
import { ExperienceProvider } from "@/hooks/useExperience";
import { CinematicBackground } from "@/components/media/CinematicBackground";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { GlassCursor } from "@/components/motion/GlassCursor";
import { IntroSequence } from "@/components/system/IntroSequence";
import { ChatBot } from "@/components/system/ChatBot";
import { LensSwitch } from "@/components/system/Lens";
import { SkipLinks } from "@/components/system/SkipLinks";
import { site } from "@/data/site";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="display text-7xl text-foreground">404</h1>
        <h2 className="mt-4 display text-3xl text-foreground">This page doesn't exist</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The link may be old or mistyped. The home page is a good place to start again.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center min-h-11 rounded-full bg-foreground px-6 text-sm font-medium text-background"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="display text-3xl text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center min-h-11 rounded-full bg-foreground px-6 text-sm font-medium text-background"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center glass min-h-11 rounded-full px-6 text-sm font-medium text-foreground"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: site.seo.title },
      { name: "description", content: site.seo.description },
      { name: "author", content: site.name },
      { property: "og:title", content: site.seo.title },
      { property: "og:description", content: site.seo.description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${site.url}/og.jpg` },
      { name: "twitter:image", content: `${site.url}/og.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=Inter:wght@400;500;600&family=Sora:wght@300;400;500&family=Source+Serif+4:opsz,wght@8..60,400..600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" data-mode="cinematic" suppressHydrationWarning>
      <head>
        {/* Before first paint, so light-theme visitors never see a dark flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("prem.color-theme")==="light")document.documentElement.classList.remove("dark")}catch(e){}',
          }}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ExperienceProvider>
        {/* Reduced motion is handled here so server and client render the same markup. */}
        <MotionConfig reducedMotion="user">
          <SkipLinks />
          <CinematicBackground />
          <ScrollProgress />
          <GlassCursor />
          <IntroSequence />
          <ChatBot />
          <LensSwitch />
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </MotionConfig>
      </ExperienceProvider>
    </QueryClientProvider>
  );
}
