import { Mail } from "lucide-react";
import { site } from "@/content/site";
import { GithubIcon, LinkedinIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg px-5 py-12 sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <a href="#top" className="font-display text-lg font-bold tracking-tight text-fg">
            Lionel<span className="text-accent">.</span>
          </a>

          <div className="flex items-center gap-2">
            {[
              { href: site.github, label: "GitHub", Icon: GithubIcon },
              { href: site.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
              { href: `mailto:${site.email}`, label: "Email", Icon: Mail },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer noopener"
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent"
              >
                <Icon className="h-4 w-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-subtle">
            © {new Date().getFullYear()} {site.name}. Built with Next.js,
            TypeScript &amp; Tailwind.
          </p>
          <p className="mono-label text-subtle">
            <span className="text-accent">●</span> {site.availability}
          </p>
        </div>
      </div>
    </footer>
  );
}
