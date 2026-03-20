import Link from "next/link";
import { Container } from "@/components/layout/container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { siteConfig, siteNavigation } from "@/lib/site";

const socialLinks = [
  {
    href: siteConfig.socials.github,
    label: "GitHub",
    icon: GitHubIcon,
  },
  {
    href: siteConfig.socials.linkedin,
    label: "LinkedIn",
    icon: LinkedInIcon,
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/8 py-10">
      <Container className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="text-lg font-semibold tracking-[-0.02em] text-slate-50">
            {siteConfig.name}
          </p>
          <p className="mt-2 max-w-xl text-sm leading-7 text-slate-400">
            A focused portfolio designed for clarity, strong technical positioning,
            and an easy path into Pedro&apos;s projects and background.
          </p>
        </div>

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
            {siteNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition duration-300 hover:text-slate-50"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition duration-300 hover:border-sky-300/30 hover:bg-sky-300/10 hover:text-slate-50"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      </Container>
    </footer>
  );
}
