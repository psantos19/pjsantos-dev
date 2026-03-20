import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillGroups } from "@/lib/site";

export function SkillsGrid() {
  return (
    <section className="section-divider py-20 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <SectionHeading
          eyebrow="Skills & Focus"
          title="Built around infrastructure thinking, security awareness, and practical delivery."
          description="The goal is not to look broad for the sake of breadth. These are the themes that consistently show up across Pedro's study, work, and public projects."
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="surface rounded-3xl p-6">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-sky-200/80">
                {group.title}
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                {group.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
