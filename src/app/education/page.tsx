import AnimatedSection from '@/components/AnimatedSection'

export const metadata = { title: 'Education — Fatiq Hussnain' }

const LocationIcon = () => (
  <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0" style={{ color: 'var(--brand-color)', opacity: 0.7 }}>
    <path d="M5.5 0C3.015 0 1 2.015 1 4.5C1 7.875 5.5 13 5.5 13C5.5 13 10 7.875 10 4.5C10 2.015 7.985 0 5.5 0ZM5.5 6.25C4.533 6.25 3.75 5.467 3.75 4.5C3.75 3.533 4.533 2.75 5.5 2.75C6.467 2.75 7.25 3.533 7.25 4.5C7.25 5.467 6.467 6.25 5.5 6.25Z" fill="currentColor"/>
  </svg>
)

const education = [
  {
    title: 'Bachelor of Science in Computer Science',
    institution: 'University of Engineering and Technology (UET) Lahore',
    location: 'Lahore, Punjab',
    period: 'Nov 2021 — Nov 2025',
    // meta: 'CGPA: 3.228 / 4.0',
    meta: null,
    description: 'Relevant courses: Programming Fundamentals, OOP, Data Structures & Algorithms, Database Management Systems, Operating Systems, Software Engineering, Computer Networks, Distributed Systems, Artificial Intelligence.',
  },
  {
    title: 'Intermediate (HSSC)',
    institution: 'Government Associate Degree College for Boys',
    location: 'Muridke, Sheikhupura',
    period: '2019 — 2021',
    meta: null,
    description: 'Computer science studies building the foundation in computer science, physics, and mathematics.',
  },
  {
    title: 'Matriculation (SSC)',
    institution: 'Suffa Secondary School',
    location: 'Muridke, Sheikhupura',
    period: '2018 — 2019',
    meta: null,
    description: 'Secondary school education with a focus on life sciences.',
  },
]

const certifications = [
  {
    title: 'Microsoft Azure Fundamentals (AZ-900)',
    institution: 'Microsoft',
    period: 'Aug 2024',
    description: 'Certified in core Azure concepts including cloud services, compute, storage, networking, and security fundamentals.',
    verifyUrl: 'https://www.credly.com/badges/8f56eba1-5772-4aa6-9687-6f0b6f735f99',
  },
  {
    title: 'Microsoft AI & ML Engineering Professional Certificate',
    institution: 'Microsoft',
    period: 'Sep 2025',
    description: 'Professional certification covering AI and machine learning engineering practices, model development, and Microsoft AI services.',
    verifyUrl: null,
  },
  {
    title: 'Google Cybersecurity Professional Certificate',
    institution: 'Google',
    period: 'Dec 2024',
    description: 'Comprehensive cybersecurity training covering network security, threat analysis, incident response, and security operations.',
    verifyUrl: 'https://coursera.org/share/dd0a7f1b8a8fc38728432815e73456b1',
  },
]

export default function EducationPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <AnimatedSection>
        <p className="font-mono text-brand text-xs tracking-[5px] uppercase mb-3 opacity-70">
          [06] — credentials
        </p>
        <h2
          className="font-display text-foreground leading-none mb-16"
          style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)' }}
        >
          Education
        </h2>
      </AnimatedSection>

      {/* Education timeline */}
      <AnimatedSection delay={0.05}>
        <p className="font-mono text-brand text-xs tracking-[4px] uppercase mb-6 opacity-60">
          ./education/
        </p>
      </AnimatedSection>

      <div className="relative space-y-4 mb-16">
        <div className="absolute left-5 top-0 bottom-0 w-px bg-dark-border hidden md:block" />

        {education.map((item, i) => (
          <AnimatedSection key={item.title} delay={0.1 + i * 0.12}>
            <div className="md:pl-16 relative">
              <div className="hidden md:flex absolute left-0 top-5 w-10 h-10 border border-dark-border bg-dark items-center justify-center">
                <div className="w-2 h-2 bg-brand" />
              </div>

              <div className="border border-dark-border bg-dark-card p-6 hover:border-brand/30 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-[10px] tracking-[2px] uppercase px-2 py-0.5 border border-dark-border text-dark-muted">
                      degree
                    </span>
                    {item.meta && (
                      <span className="font-mono text-[10px] px-2 py-0.5 border border-brand/20 text-brand bg-brand/5">
                        {item.meta}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-dark-muted text-xs">{item.period}</span>
                </div>
                <h3 className="font-mono text-foreground font-semibold text-base mb-1">
                  {item.title}
                </h3>
                <p className="font-mono text-brand text-xs opacity-70 mb-0.5">{item.institution}</p>
                <p className="font-mono text-dark-muted text-xs mb-3 opacity-60 flex items-center gap-1">
                  <LocationIcon />
                  {item.location}
                </p>
                <p className="font-mono text-dark-muted text-xs leading-6">{item.description}</p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>

      {/* Certifications */}
      <AnimatedSection delay={0.45}>
        <p className="font-mono text-brand text-xs tracking-[4px] uppercase mb-6 opacity-60">
          ./certifications/
        </p>
      </AnimatedSection>

      <div className="space-y-4">
        {certifications.map((cert, i) => (
          <AnimatedSection key={cert.title} delay={0.5 + i * 0.12}>
            <div className="border border-brand/20 bg-dark-card p-6 hover:border-brand/40 transition-colors">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                <span className="font-mono text-[10px] tracking-[2px] uppercase px-2 py-0.5 border border-brand/30 text-brand bg-brand/5">
                  certification
                </span>
                <span className="font-mono text-dark-muted text-xs">{cert.period}</span>
              </div>
              <h3 className="font-mono text-foreground font-semibold text-base mb-1">
                {cert.title}
              </h3>
              <p className="font-mono text-brand text-xs opacity-60 mb-3">{cert.institution}</p>
              <p className="font-mono text-dark-muted text-xs leading-6 mb-4">{cert.description}</p>
              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-brand opacity-50 hover:opacity-100 transition-opacity"
                >
                  verify credential ↗
                </a>
              )}
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  )
}
