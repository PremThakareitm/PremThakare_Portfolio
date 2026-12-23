import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline px-4 pb-24 pt-12 sm:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-10">
        <div className="max-w-sm">
          <p className="display text-2xl text-foreground">{site.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {site.roles.join(", ")}. {site.hero.availability}.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-16 gap-y-8">
          <ul className="grid content-start gap-3">
            {site.nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="grid content-start gap-3">
            <li>
              <a href={`mailto:${site.contact.email}`} className={linkClass}>
                Email
              </a>
            </li>
            <li>
              <a
                href={site.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.contact.github} target="_blank" rel="noreferrer" className={linkClass}>
                GitHub
              </a>
            </li>
            <li>
              <a href={site.resume} download className={linkClass}>
                Download resume
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
