import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { featuredProjects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected portfolio projects from Pedro Santos.",
};

export default function ProjectsPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work across security, IoT, and distributed systems."
          description="A fuller case-study archive will follow, but these projects already show the blend of infrastructure thinking and product execution behind Pedro's work."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <a
              key={project.title}
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="surface rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-300/30"
            >
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-sky-200/80">
                {project.category}
              </p>
              <h2 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-slate-50">
                {project.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                {project.description}
              </p>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
