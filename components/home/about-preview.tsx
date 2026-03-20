import Link from "next/link";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site";

const detailCards = [
  {
    label: "Current role",
    value: siteConfig.currentRole,
  },
  {
    label: "Education",
    value: siteConfig.education,
  },
  {
    label: "Interests",
    value: "Hyrox, tennis, photography, snowboarding, and Erasmus experience in Spain.",
  },
];

export function AboutPreview() {
  return (
    <section className="section-divider py-20 sm:py-24">
      <Container className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="surface rounded-[2rem] p-8 sm:p-10">
          <SectionHeading
            eyebrow="About Preview"
            title="A portfolio shaped by both systems engineering and product-minded development."
            description="A concise snapshot of the experience behind the work, with room for a deeper timeline and case-study context."
          />

          <div className="mt-8 space-y-5 text-base leading-8 text-slate-300">
            <p>{siteConfig.aboutPreview}</p>
            <p>{siteConfig.aboutDetail}</p>
          </div>

          <Link
            href="/about"
            className="mt-8 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-50 transition duration-300 hover:border-sky-300/30 hover:bg-sky-300/10"
          >
            Read the background
          </Link>
        </div>

        <div className="grid gap-4">
          {detailCards.map((card) => (
            <div key={card.label} className="surface rounded-3xl p-6">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-sky-200/80">
                {card.label}
              </p>
              <p className="mt-4 text-base leading-7 text-slate-50">{card.value}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
