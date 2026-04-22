import AnimatedSection from '@/components/AnimatedSection'

export const metadata = { title: 'Experience — Fatiq Hussnain' }

const LocationIcon = () => (
  <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0" style={{ color: 'var(--brand-color)', opacity: 0.7 }}>
    <path d="M5.5 0C3.015 0 1 2.015 1 4.5C1 7.875 5.5 13 5.5 13C5.5 13 10 7.875 10 4.5C10 2.015 7.985 0 5.5 0ZM5.5 6.25C4.533 6.25 3.75 5.467 3.75 4.5C3.75 3.533 4.533 2.75 5.5 2.75C6.467 2.75 7.25 3.533 7.25 4.5C7.25 5.467 6.467 6.25 5.5 6.25Z" fill="currentColor"/>
  </svg>
)

const work = [
  {
    role: 'Associate Software Engineer',
    company: 'Techroniqs',
    companyUrl: 'https://www.techroniqs.com/',
    location: 'Lahore, Pakistan',
    period: 'Nov 2025 — Present',
    type: 'full-time',
    current: true,
    summary: 'Working on below projects.',
    projects: [
      {
        name: 'Healthcare Web Application — eliashealth.app',
        tag: 'full-stack',
        bullets: [
          'Building a production-grade healthcare webapp integrating LLMs, RAG pipelines, and real-time speech-to-text via Speechmatics.',
          'Working with Next.js, OpenAI, PostgreSQL, tRPC (react-query), and AWS S3 for a full-stack cloud-native architecture.',
          'App is deployed on Vercel across staging and production environments at eliashealth.app with regular CI/CD releases.',
          'Developing rest apis for mobile app.'
        ],
        stack: ['Next.js', 'OpenAI', 'RAG', 'PostgreSQL', 'tRPC', 'AWS S3', 'Speechmatics', 'LLMs', 'Vercel', 'REST APIs'],
      },
      {
        name: 'SEO SaaS Platform — searchatlas.com',
        tag: 'frontend',
        bullets: [
          'Shipping pixel-perfect, responsive UI for a global SaaS SEO platform used by agencies, enterprises, and in-house marketing teams.',
          'Building reusable React components and dashboard experiences with a focus on performance, accessibility, and design-system consistency.',
          'Collaborating with a distributed product team to translate Figma designs into production-ready frontend code.',
        ],
        stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Figma'],
      },
    ],
  },
  {
    role: 'Software Development Intern',
    company: 'A2Z Tech',
    companyUrl: null,
    location: 'Muridke, Pakistan',
    period: 'Jun 2025 — Sep 2025',
    type: 'internship',
    current: false,
    summary: null,
    projects: [
      {
        name: null,
        tag: null,
        bullets: [
          'Developed a fully responsive website for a marketing agency using Go High Level.',
          'Built and deployed a React-based web application with a Supabase backend to Azure Web App Service.',
          'Connected Azure SQL Database to the local web app and deployed it to Azure App Service.',
          'Gained practical expertise in React, Tailwind CSS, JavaScript, and Azure deployment pipelines.',
        ],
        stack: ['React', 'Tailwind CSS', 'JavaScript', 'Supabase', 'Azure Web App', 'Azure SQL', 'Go High Level'],
      },
    ],
  },
]

const training = [
  {
    title: 'Cloud Computing Certification',
    institution: 'Govt. College of Technology, Railway Road',
    location: 'Lahore, Pakistan',
    period: 'May 2024 — Aug 2024',
    bullets: [
      'Completed Azure Fundamentals AZ-900 certification covering core cloud services, compute, storage, and networking.',
      'Deployed Spring Boot applications to Azure App Service with PostgreSQL and automated CI/CD pipelines.',
      'Configured Azure Virtual Machines, Virtual Networks, and security groups for scalable cloud infrastructure.',
      'Implemented Azure Blob Storage, SQL Database, and Key Vault for secure data management.',
    ],
  },
]

export default function ExperiencePage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <AnimatedSection>
        <p className="font-mono text-brand text-xs tracking-[5px] uppercase mb-3 opacity-70">
          [03] — career
        </p>
        <h2
          className="font-display text-foreground leading-none mb-16"
          style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)' }}
        >
          Experience
        </h2>
      </AnimatedSection>

      {/* Work Experience */}
      <AnimatedSection delay={0.05}>
        <p className="font-mono text-brand text-xs tracking-[4px] uppercase mb-6 opacity-60">
          ./work/
        </p>
      </AnimatedSection>

      <div className="space-y-4 mb-16">
        {work.map((job, i) => (
          <AnimatedSection key={job.company} delay={0.1 + i * 0.12}>
            <div className={`border bg-dark-card p-6 hover:border-brand/40 transition-colors ${job.current ? 'border-brand/30' : 'border-dark-border'}`}>
              {/* Header row */}
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className={`font-mono text-[10px] tracking-[2px] uppercase px-2 py-0.5 border ${job.current ? 'border-brand/40 text-brand bg-brand/5' : 'border-dark-border text-dark-muted'}`}>
                    {job.type}
                  </span>
                </div>
                <span className="font-mono text-dark-muted text-xs">{job.period}</span>
              </div>

              {/* Role + Company */}
              <h3 className="font-mono text-foreground font-semibold text-base mb-0.5">
                {job.role}
              </h3>
              <div className="flex items-center gap-2 mb-1">
                {job.companyUrl ? (
                  <a
                    href={job.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-brand text-xs opacity-70 hover:opacity-100 transition-opacity"
                  >
                    {job.company} ↗
                  </a>
                ) : (
                  <span className="font-mono text-brand text-xs opacity-70">{job.company}</span>
                )}
              </div>
              <p className="font-mono text-dark-muted text-xs mb-4 flex items-center gap-1 opacity-60">
                <LocationIcon />
                {job.location}
              </p>

              {/* Summary (only when multiple projects) */}
              {job.summary && job.projects.length > 1 && (
                <p className="font-mono text-xs text-dark-muted leading-6 mb-5 opacity-80">
                  {job.summary}
                </p>
              )}

              {/* Projects */}
              <div className="space-y-4">
                {job.projects.map((proj, pi) => {
                  const showProjectShell = job.projects.length > 1 || proj.name
                  return (
                    <div
                      key={pi}
                      className={showProjectShell ? 'border-l-2 border-brand/30 pl-4 py-1' : ''}
                    >
                      {/* Project header */}
                      {proj.name && (
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          {proj.tag && (
                            <span className="font-mono text-[9px] tracking-[2px] uppercase px-1.5 py-0.5 border border-brand/30 text-brand bg-brand/5 opacity-90">
                              {proj.tag}
                            </span>
                          )}
                          <span className="font-mono text-xs text-brand opacity-85">
                            ▸ {proj.name}
                          </span>
                        </div>
                      )}

                      {/* Bullets */}
                      <ul className="space-y-2 mb-4">
                        {proj.bullets.map((b, j) => (
                          <li key={j} className="flex items-start gap-2 font-mono text-xs text-dark-muted leading-6">
                            <span className="text-brand opacity-50 mt-0.5 shrink-0">—</span>
                            {b}
                          </li>
                        ))}
                      </ul>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-1.5">
                        {proj.stack.map((tech) => (
                          <span key={tech} className="font-mono text-[10px] px-2 py-0.5 border border-dark-border text-dark-muted">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>

      {/* Training */}
      <AnimatedSection delay={0.35}>
        <p className="font-mono text-brand text-xs tracking-[4px] uppercase mb-6 opacity-60">
          ./training/
        </p>
      </AnimatedSection>

      <div className="space-y-4">
        {training.map((item, i) => (
          <AnimatedSection key={item.title} delay={0.4 + i * 0.12}>
            <div className="border border-dark-border bg-dark-card p-6 hover:border-brand/30 transition-colors">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                <span className="font-mono text-[10px] tracking-[2px] uppercase px-2 py-0.5 border border-dark-border text-dark-muted">
                  training
                </span>
                <span className="font-mono text-dark-muted text-xs">{item.period}</span>
              </div>
              <h3 className="font-mono text-foreground font-semibold text-base mb-0.5">
                {item.title}
              </h3>
              <p className="font-mono text-brand text-xs opacity-70 mb-1">{item.institution}</p>
              <p className="font-mono text-dark-muted text-xs mb-4 flex items-center gap-1 opacity-60">
                <LocationIcon />
                {item.location}
              </p>
              <ul className="space-y-2">
                {item.bullets.map((b, j) => (
                  <li key={j} className="flex items-start gap-2 font-mono text-xs text-dark-muted leading-6">
                    <span className="text-brand opacity-50 mt-0.5 shrink-0">—</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  )
}
