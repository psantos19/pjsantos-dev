import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { profileHighlights, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Background, focus areas, and current work from Pedro Santos.",
};

export default function AboutPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="surface rounded-[2rem] p-8 sm:p-10">
          <SectionHeading
            eyebrow="About"
            title="Background, focus areas, and engineering direction."
            description="Pedro works at the intersection of connectivity engineering, secure systems, and development, with a profile shaped by both academic depth and practical delivery."
          />
          <div className="mt-8 space-y-5 text-base leading-8 text-slate-300">
            <p>{siteConfig.aboutPreview}</p>
            <p>{siteConfig.aboutDetail}</p>
          </div>
        </div>
        <div className="grid gap-4">
          {profileHighlights.map((highlight) => (
            <div key={highlight.label} className="surface rounded-3xl p-6">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-sky-200/80">
                {highlight.label}
              </p>
              <p className="mt-3 text-lg font-semibold tracking-[-0.02em] text-slate-50">
                {highlight.value}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
