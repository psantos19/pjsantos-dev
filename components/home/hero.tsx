import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ExternalArrowIcon, GitHubIcon, LinkedInIcon, MapPinIcon } from "@/components/ui/icons";
import { profileHighlights, siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-16 sm:pb-24 sm:pt-20">
      <Container className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-sky-300/20 bg-sky-300/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.28em] text-sky-100">
              {siteConfig.location}
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-xs uppercase tracking-[0.28em] text-slate-300">
              {siteConfig.currentRoleShort}
            </span>
          </div>

          <h1 className="mt-8 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.06em] text-slate-50 sm:text-6xl lg:text-7xl">
            Network engineering depth,
            <span className="text-gradient block">developer-level execution.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            {siteConfig.heroSummary}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-300 px-6 py-3.5 text-sm font-semibold text-slate-950 transition duration-300 hover:-translate-y-0.5 hover:bg-sky-200"
            >
              View selected projects
              <ExternalArrowIcon className="h-4 w-4" />
            </Link>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-50 transition duration-300 hover:-translate-y-0.5 hover:border-sky-300/30 hover:bg-sky-300/10"
            >
              Connect on LinkedIn
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {profileHighlights.map((item) => (
              <div key={item.label} className="surface rounded-3xl p-5">
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-sky-200/80">
                  {item.label}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-50">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="surface relative overflow-hidden rounded-[2rem] p-7 sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(125,211,252,0.14),transparent_56%)]" />
          <div className="relative">
            <div className="flex items-center gap-4">
              <Image
                src={siteConfig.avatarUrl}
                alt={`${siteConfig.name} GitHub avatar`}
                width={112}
                height={112}
                sizes="112px"
                preload
                className="h-24 w-24 rounded-[1.75rem] border border-white/10 object-cover shadow-2xl shadow-sky-500/10 sm:h-28 sm:w-28"
              />
              <div>
                <p className="text-2xl font-semibold tracking-[-0.04em] text-slate-50">
                  {siteConfig.name}
                </p>
                <p className="mt-2 text-sm text-slate-300">{siteConfig.role}</p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300">
                  <MapPinIcon className="h-3.5 w-3.5 text-sky-200" />
                  {siteConfig.location}
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4 text-sm leading-7 text-slate-300">
              <p>{siteConfig.bio}</p>
              <p>{siteConfig.heroDetail}</p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:border-sky-300/30 hover:bg-sky-300/10"
              >
                <GitHubIcon className="h-5 w-5 text-sky-200" />
                <p className="mt-4 text-sm font-semibold text-slate-50">GitHub</p>
                <p className="mt-1 text-sm text-slate-400">Public code, labs, and experiments</p>
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:border-sky-300/30 hover:bg-sky-300/10"
              >
                <LinkedInIcon className="h-5 w-5 text-sky-200" />
                <p className="mt-4 text-sm font-semibold text-slate-50">LinkedIn</p>
                <p className="mt-1 text-sm text-slate-400">Professional network and outreach</p>
              </a>
            </div>
          </div>
        </aside>
      </Container>
    </section>
  );
}
