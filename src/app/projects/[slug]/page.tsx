import { notFound } from 'next/navigation'
import Link from 'next/link'
import AnimatedSection from '@/components/AnimatedSection'
import SkillBadge from '@/components/SkillBadge'
import { projects, getProjectBySlug } from '@/lib/projects'

const slugToHash: Record<string, string> = {
  'spring-boot-azure-functions': 'a3f291c',
  'springboot-blog-application': 'b7e12d9',
  'quiz-app-kotlin': 'c9a4f80',
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}
  return { title: `${project.name} — Fatiq Hussnain` }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const hash = slugToHash[project.slug] ?? 'f00ba12'

  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <AnimatedSection>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-dark-muted hover:text-brand font-mono text-xs mb-10 transition-colors"
        >
          ← back to projects
        </Link>

        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-xs text-brand opacity-50">[{hash}]</span>
          <span className="font-mono text-xs text-dark-muted uppercase tracking-widest">
            {project.category}
          </span>
        </div>

        <h1
          className="font-display text-foreground leading-none mb-6"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
        >
          {project.name}
        </h1>
        <p className="font-mono text-dark-muted text-sm leading-7 mb-10 max-w-2xl">
          {project.fullDescription}
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <div className="border border-dark-border bg-dark-card p-6 mb-6">
          <p className="font-mono text-brand text-xs tracking-[3px] uppercase mb-4 opacity-70">
            tech_stack/
          </p>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <SkillBadge key={tech} name={tech} />
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <div className="border border-dark-border bg-dark-card p-6 mb-8">
          <p className="font-mono text-brand text-xs tracking-[3px] uppercase mb-4 opacity-70">
            key_features/
          </p>
          <ul className="space-y-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 font-mono text-xs text-dark-muted leading-6">
                <span className="text-brand mt-0.5 opacity-70">▸</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.3}>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-brand text-dark font-mono text-xs tracking-widest uppercase px-6 py-3 hover:bg-brand/80 transition-colors"
        >
          View on GitHub ↗
        </a>
      </AnimatedSection>
    </section>
  )
}
