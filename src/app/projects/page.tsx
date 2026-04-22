import AnimatedSection from '@/components/AnimatedSection'
import ProjectCard from '@/components/ProjectCard'
import { projects } from '@/lib/projects'

export const metadata = { title: 'Projects — Fatiq Hussnain' }

export default function ProjectsPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <AnimatedSection>
        <p className="font-mono text-brand text-xs tracking-[5px] uppercase mb-3 opacity-70">
          [04] — work
        </p>
        <h2
          className="font-display text-foreground leading-none mb-4"
          style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)' }}
        >
          Projects
        </h2>
        <p className="font-mono text-dark-muted text-sm mb-16 max-w-md">
          Webapps, Frontend designs, Backend APIs, cloud integrations, and Android apps.
        </p>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project, i) => (
          <AnimatedSection key={project.slug} delay={i * 0.1}>
            <ProjectCard project={project} />
          </AnimatedSection>
        ))}
      </div>
    </section>
  )
}
