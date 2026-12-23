import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/data/site";

type GithubUser = {
  login: string;
  name: string | null;
  public_repos: number;
  followers: number;
  html_url: string;
  avatar_url: string;
};

const user = site.githubUser;

async function loadGithub() {
  const res = await fetch(`https://api.github.com/users/${user}`);
  if (!res.ok) throw new Error("GitHub profile unavailable");
  return (await res.json()) as GithubUser;
}

export function GithubStrip() {
  const query = useQuery({
    queryKey: ["github", user],
    queryFn: loadGithub,
    staleTime: 30 * 60 * 1000,
    retry: 1,
  });

  if (query.isError) {
    return (
      <a
        href={site.contact.github}
        target="_blank"
        rel="noreferrer"
        className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm text-foreground"
      >
        GitHub: {site.contact.githubLabel}
        <ArrowUpRight className="size-4" />
      </a>
    );
  }

  if (query.isLoading || !query.data) {
    return <div className="glass h-28 animate-pulse rounded-[24px]" aria-hidden />;
  }

  const profile = query.data;

  return (
    <div>
      <Reveal className="glass flex flex-wrap items-center gap-5 rounded-[24px] p-5 sm:p-6">
        <img
          src={profile.avatar_url}
          alt=""
          width={56}
          height={56}
          className="size-14 rounded-full border border-hairline"
        />
        <div className="min-w-48 flex-1">
          <p className="label-xs text-muted-foreground">GitHub</p>
          <a
            href={profile.html_url}
            target="_blank"
            rel="noreferrer"
            className="mt-1 inline-flex items-center gap-2 text-foreground hover:underline"
          >
            {profile.name ?? profile.login}
            <ArrowUpRight className="size-3.5" />
          </a>
          <p className="mt-1 text-sm text-muted-foreground">
            The code behind most of these projects is public. Have a look around.
          </p>
        </div>
        <dl className="flex gap-6 text-sm">
          <div>
            <dt className="label-xs text-muted-foreground">Repos</dt>
            <dd className="mt-1 text-foreground">{profile.public_repos}</dd>
          </div>
          <div>
            <dt className="label-xs text-muted-foreground">Followers</dt>
            <dd className="mt-1 text-foreground">{profile.followers}</dd>
          </div>
        </dl>
      </Reveal>
    </div>
  );
}
