'use client'

import { useState } from 'react'
import AnimatedSection from '@/components/AnimatedSection'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error()
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <AnimatedSection>
        <p className="font-mono text-brand text-xs tracking-[5px] uppercase mb-3 opacity-70">
          [06] — reach out
        </p>
        <h2
          className="font-display text-foreground leading-none mb-4"
          style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)' }}
        >
          Contact
        </h2>
        <p className="font-mono text-dark-muted text-sm mb-16 max-w-md">
          Have a project in mind or just want to say hello?
          <br />
          I&apos;ll get back to you.
        </p>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 gap-12">
        <AnimatedSection delay={0.1}>
          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { key: 'name', label: 'name', type: 'text', placeholder: 'your name' },
              { key: 'email', label: 'email', type: 'email', placeholder: 'your@email.com' },
            ].map((field) => (
              <div key={field.key}>
                <label className="font-mono text-brand text-xs tracking-[3px] uppercase block mb-2 opacity-70">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  required
                  value={form[field.key as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  className="w-full bg-dark-card border border-dark-border px-4 py-3 text-foreground text-xs font-mono focus:outline-none focus:border-brand transition-colors"
                  placeholder={field.placeholder}
                />
              </div>
            ))}

            <div>
              <label className="font-mono text-brand text-xs tracking-[3px] uppercase block mb-2 opacity-70">
                message
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-dark-card border border-dark-border px-4 py-3 text-foreground text-xs font-mono focus:outline-none focus:border-brand transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full bg-brand text-dark font-mono text-xs tracking-widest uppercase py-3 hover:bg-brand/80 transition-colors disabled:opacity-50"
            >
              {status === 'sending' ? '// sending...' : '// send_message()'}
            </button>

            {status === 'sent' && (
              <p className="text-brand font-mono text-xs text-center opacity-80">
                ✓ message transmitted — I&apos;ll respond soon.
              </p>
            )}
            {status === 'error' && (
              <p className="font-mono text-xs text-center" style={{ color: '#cc6666' }}>
                ! transmission failed. please try again.
              </p>
            )}
          </form>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="border border-dark-border bg-dark-card p-6">
            <p className="font-mono text-brand text-xs tracking-[3px] uppercase mb-5 opacity-70">
              ./find_me/
            </p>
            <div className="space-y-4">
              {[
                { label: 'GitHub', handle: 'github.com/fatiq123', url: 'https://github.com/fatiq123' },
                { label: 'LinkedIn', handle: 'fatiq-hussnain', url: 'https://www.linkedin.com/in/fatiq-hussnain-146a32293/' },
                { label: 'Twitter / X', handle: '@fatiq_hussnain', url: 'https://x.com/fatiq_hussnain' },
                { label: 'Instagram', handle: '@fatiqhussnain', url: 'https://www.instagram.com/fatiqhussnain/' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <span className="font-mono text-brand text-xs opacity-30 group-hover:opacity-80 transition-opacity">
                    ⟶
                  </span>
                  <span className="font-mono text-xs text-dark-muted group-hover:text-brand transition-colors">
                    {s.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
