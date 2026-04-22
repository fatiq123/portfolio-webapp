export default function Footer() {
  return (
    <footer className="border-t border-dark-border mt-24 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="font-mono text-dark-muted text-xs">
          <span className="text-brand">©</span> 2026 fatiq_hussnain
        </p>
        <div className="flex gap-6">
          {[
            { label: 'github', url: 'https://github.com/fatiq123' },
            { label: 'linkedin', url: 'https://www.linkedin.com/in/fatiq-hussnain-146a32293/' },
            { label: 'twitter', url: 'https://x.com/fatiq_hussnain' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-dark-muted hover:text-brand transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
