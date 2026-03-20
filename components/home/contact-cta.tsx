import Link from "next/link";
import { Container } from "@/components/layout/container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { siteConfig } from "@/lib/site";

export function ContactCta() {
  return (
    <section className="pb-20 pt-6 sm:pb-24">
      <Container>
        <div className="surface rounded-[2rem] p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-sky-200/80">
                Contact
              </p>
              <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.04em] text-slate-50 sm:text-4xl">
                Open to conversations with recruiters, engineering teams, and collaborators.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
                Reach out through LinkedIn, review public code on GitHub, or head to
                the contact page for a cleaner handoff into a conversation.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-300 px-6 py-3.5 text-sm font-semibold text-slate-950 transition duration-300 hover:-translate-y-0.5 hover:bg-sky-200"
              >
                <LinkedInIcon className="h-4 w-4" />
                Reach out on LinkedIn
              </a>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-50 transition duration-300 hover:-translate-y-0.5 hover:border-sky-300/30 hover:bg-sky-300/10"
              >
                <GitHubIcon className="h-4 w-4" />
                Browse GitHub
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-transparent px-6 py-3.5 text-sm font-semibold text-slate-300 transition duration-300 hover:border-sky-300/30 hover:text-slate-50"
              >
                Open contact page
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
