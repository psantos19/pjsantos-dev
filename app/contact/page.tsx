import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { ExternalArrowIcon, GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact and social links for Pedro Santos.",
};

const links = [
  {
    href: siteConfig.socials.linkedin,
    label: "LinkedIn",
    description: "Best for recruiter outreach, collaborations, and professional introductions.",
    icon: LinkedInIcon,
  },
  {
    href: siteConfig.socials.github,
    label: "GitHub",
    description: "A good place to explore code, labs, technical experiments, and project history.",
    icon: GitHubIcon,
  },
];

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Contact"
          title="Reach out through the channels where Pedro is most active."
          description="LinkedIn and GitHub are available now for recruiter outreach, collaboration, and technical review. A dedicated public email address can be added here when needed."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="surface group rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-300/30"
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-6 w-6 text-sky-200" />
                  <ExternalArrowIcon className="h-4 w-4 text-slate-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-200" />
                </div>
                <h2 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-slate-50">
                  {link.label}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {link.description}
                </p>
              </a>
            );
          })}
        </div>
        <div className="surface rounded-3xl p-6">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-sky-200/80">
            Email
          </p>
          <p className="mt-3 text-base leading-7 text-slate-300">
            A dedicated contact email can be added here once the preferred public
            address is confirmed.
          </p>
        </div>
      </Container>
    </section>
  );
}
