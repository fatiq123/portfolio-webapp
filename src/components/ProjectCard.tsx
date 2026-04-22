import Link from 'next/link'
import { Project } from '@/types'

const slugToHash: Record<string, string> = {
  'spring-boot-azure-functions': 'a3f291c',
  'springboot-blog-application': 'b7e12d9',
  'quiz-app-kotlin': 'c9a4f80',
}

interface Props {
  project: Project
}

export default function ProjectCard({ project }: Props) {
  const hash = slugToHash[project.slug] ?? 'f00ba12'

  return (
    <div className="group border border-dark-border bg-dark-card p-5 hover:border-brand/40 transition-all flex flex-col gap-4">
      {/* Commit header */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] text-brand opacity-50 tracking-wider">[{hash}]</span>
        <span className="font-mono text-[10px] text-dark-muted uppercase tracking-widest">
          {project.category.split(' · ')[0]}
        </span>
      </div>

      {/* Name + description */}
      <div className="flex-1">
        <h3 className="font-mono text-sm font-semibold text-foreground mb-2 group-hover:text-brand transition-colors leading-snug">
          {project.name}
        </h3>
        <p className="font-mono text-xs text-dark-muted leading-relaxed line-clamp-2">
          {project.shortDescription}
        </p>
      </div>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-1.5">
        {project.category.split(' · ').map((tech) => (
          <span
            key={tech}
            className="font-mono text-[10px] px-2 py-0.5 border border-dark-border text-dark-muted"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-4 border-t border-dark-border pt-4">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-brand hover:opacity-70 transition-opacity"
        >
          GitHub ↗
        </a>
        <Link
          href={`/projects/${project.slug}`}
          className="font-mono text-xs text-dark-muted hover:text-foreground transition-colors"
        >
          Details →
        </Link>
      </div>
    </div>
  )
}
