import AnimatedSection from '@/components/AnimatedSection'

export const metadata = { title: 'About — Fatiq Hussnain' }

const stats = [
  { value: '4+', label: 'projects shipped' },
  { value: '3', label: 'certifications' },
  { value: '4', label: 'years of coding' },
  { value: '∞', label: 'cups of coffee' },
]

export default function AboutPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <AnimatedSection>
        <p className="font-mono text-brand text-xs tracking-[5px] uppercase mb-3 opacity-70">
          [02] — background
        </p>
        <h2
          className="font-display text-foreground leading-none mb-16"
          style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)' }}
        >
          About Me
        </h2>
      </AnimatedSection>

      {/* Stats strip */}
      {/* <AnimatedSection delay={0.1}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-border mb-16">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-dark p-6 flex flex-col gap-1">
              <span
                className="font-display text-brand leading-none"
                style={{ fontSize: '2.8rem' }}
              >
                {stat.value}
              </span>
              <span className="font-mono text-dark-muted text-xs">{stat.label}</span>
            </div>
          ))}
        </div>
      </AnimatedSection> */}

      <div className="grid md:grid-cols-2 gap-12">
        <AnimatedSection delay={0.15}>
          <div className="space-y-5 font-mono text-dark-muted text-sm leading-7">
            <p>
              I&apos;m <span className="text-foreground">Fatiq Hussnain</span>, a Computer Science
              graduate from UET Lahore, specialising in cloud computing and distributed
              architectures. Currently working as a{' '}
              <span className="text-brand">Associate Software Engineer at Techroniqs</span>, building
              production webapps with Next.js, OpenAI, AWS, and PostgreSQL.
            </p>
            <p>
              I build scalable applications using <span className="text-brand">Next js, Java, Spring Boot, Azure, and AWS</span>,
              including serverless systems and AI-powered services with OpenAI and Azure Cognitive Services.
              I also build native Android apps with <span className="text-brand">Kotlin</span>.
            </p>
            <p>
              I hold certifications in <span className="text-brand">Microsoft Azure AZ-900</span>,{' '}
              <span className="text-brand">Google Cybersecurity</span>, and{' '}
              <span className="text-brand">Microsoft AI & ML Engineering</span>. My interests are
              in distributed systems, cloud computing, and machine learning applications in software
              engineering.
            </p>
            <div className="pt-4">
              <a
                href="/fatiq-hussnain-cv.pdf"
                download="Fatiq_Hussnain_CV.pdf"
                className="inline-flex items-center gap-2 font-mono text-xs px-5 py-2.5 border border-brand/40 text-brand hover:bg-brand/10 transition-all"
              >
                <svg width="11" height="12" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5.5 0V8M5.5 8L2 4.5M5.5 8L9 4.5M1 10.5H10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                download cv
              </a>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="border border-dark-border bg-dark-card p-6">
            <p className="font-mono text-brand text-xs tracking-[3px] uppercase mb-5 opacity-70">
              ./fatiq/
            </p>
            <div className="font-mono text-xs space-y-1 leading-6">
              <p className="text-dark-muted">
                ├── <span className="text-foreground">location</span>
                {'  '}
                <span className="text-brand">Lahore, Pakistan</span>
              </p>
              {/* <p className="text-dark-muted">
                ├── <span className="text-foreground">university</span> UET Lahore
              </p> */}
              {/* <p className="text-dark-muted">
                ├── <span className="text-foreground">degree</span>
                {'    '}BS Computer Science (3.228 GPA)
              </p> */}
              <p className="text-dark-muted">
                ├── <span className="text-foreground">role</span>
                {'      '}Associate Software Engineer @ Techroniqs
              </p>
              {/* <p className="text-dark-muted">│</p> */}
              {/* <p className="text-dark-muted">├── certifications/</p>
              <p className="text-dark-muted">
                │{'   '}├── <span className="text-foreground">AZ-900</span> (Microsoft, Aug 2024)
              </p>
              <p className="text-dark-muted">
                │{'   '}├── <span className="text-foreground">AI & ML Eng.</span> (Microsoft, Sep 2025)
              </p>
              <p className="text-dark-muted">
                │{'   '}└── <span className="text-foreground">Cybersecurity</span> (Google, Dec 2024)
              </p>
              <p className="text-dark-muted">│</p> */}
              <p className="text-dark-muted">
                └── <span className="text-foreground">status</span>
                {'    '}
                <span className="text-brand">employed + open_to_opportunities</span>
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
