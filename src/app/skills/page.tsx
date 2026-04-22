import AnimatedSection from '@/components/AnimatedSection'
import SkillBadge from '@/components/SkillBadge'

export const metadata = { title: 'Skills — Fatiq Hussnain' }

const skillGroups = [
  {
    category: 'frontend',
    path: '~/stack/frontend/',
    skills: ['React', 'Next js',],
  },
  {
    category: 'backend',
    path: '~/stack/backend/',
    skills: ['Java', 'Spring Boot', 'REST APIs', 'JPA / Hibernate'],
  },
  {
    category: 'mobile',
    path: '~/stack/mobile/',
    skills: ['Kotlin', 'Jetpack Compose', 'XML Layouts'],
  },

  {
    category: 'databases',
    path: '~/stack/databases/',
    skills: ['PostgreSQL', 'MySQL'],
  },
  {
    category: 'tools',
    path: '~/stack/tools/',
    skills: ['Claude Code', 'Git', 'GitHub', 'Postman'],
  },
    {
    category: 'cloud',
    path: '~/stack/cloud/',
    skills: ['Azure App Service', 'Azure Functions', 'Azure Storage', 'Azure Cognitive Services', 'AWS Elastic Beanstalk', 'AWS RDS', 'AWS S3'],
  },
]

export default function SkillsPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <AnimatedSection>
        <p className="font-mono text-brand text-xs tracking-[5px] uppercase mb-3 opacity-70">
          [04] — capabilities
        </p>
        <h2
          className="font-display text-foreground leading-none mb-16"
          style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)' }}
        >
          Skills
        </h2>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 gap-4">
        {skillGroups.map((group, i) => (
          <AnimatedSection key={group.category} delay={i * 0.07}>
            <div className="border border-dark-border bg-dark-card p-5 hover:border-brand/30 transition-colors">
              <div className="flex items-center gap-2 mb-3">
                <span className="font-mono text-xs text-dark-muted opacity-40">{group.path}</span>
              </div>
              <p className="font-mono text-xs text-brand tracking-[3px] uppercase mb-3 opacity-80">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <SkillBadge key={skill} name={skill} />
                ))}
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  )
}
