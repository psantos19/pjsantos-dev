import { AboutPreview } from "@/components/home/about-preview";
import { ContactCta } from "@/components/home/contact-cta";
import { Hero } from "@/components/home/hero";
import { SkillsGrid } from "@/components/home/skills-grid";
import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/ui/project-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { featuredProjects } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />

      <section id="featured-projects" className="section-divider py-20 sm:py-24">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Featured Projects"
            title="A focused mix of cybersecurity, distributed systems, and product thinking."
            description="A small curated set of projects that best represent Pedro's technical range and problem-solving style."
          />
          <div className="grid gap-6 xl:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </Container>
      </section>

      <SkillsGrid />
      <AboutPreview />
      <ContactCta />
    </>
  );
}
