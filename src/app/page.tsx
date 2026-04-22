'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const roles = ['Frontend', 'Backend', 'Azure', 'AWS', 'Android']

const terminalLines = [
  { type: 'cmd', text: '$ whoami' },
  { type: 'out', text: 'fatiq_hussnain' },
  { type: 'cmd', text: '$ cat config.yml' },
  { type: 'out', text: 'location:  Lahore, Pakistan' },
  { type: 'out', text: 'role:      Associate Software Engineer' },
  { type: 'out', text: 'status:    open_to_work' },
  { type: 'cmd', text: '$ ls ./stack/' },
  { type: 'out', text: 'next.js/ java/  spring-boot/  kotlin/  azure/' },
  { type: 'cmd', text: '$ git log --oneline -3' },
  { type: 'hash', text: 'a3f291c feat: Azure media processing pipeline' },
  { type: 'hash', text: 'b7e12d9 feat: Blog API with JWT + Swagger' },
  { type: 'hash', text: 'c9a4f80 feat: QuizApp Kotlin + Firebase' },
]

export default function HomePage() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout: NodeJS.Timeout
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2500)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
    } else {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex])

  useEffect(() => {
    if (visibleLines >= terminalLines.length) return
    const timeout = setTimeout(() => setVisibleLines((n) => n + 1), 200)
    return () => clearTimeout(timeout)
  }, [visibleLines])

  return (
    <section className="relative min-h-[calc(100vh-64px)] flex flex-col justify-center px-6 overflow-hidden">

      {/* Amber dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(245,166,35,0.1) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Giant name watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-display leading-none tracking-[0.08em]"
          style={{
            fontSize: 'clamp(10rem, 28vw, 28rem)',
            WebkitTextStroke: '1px rgba(245,166,35,0.18)',
            color: 'transparent',
          }}
        >
          FATIQ
        </span>
      </div>

      <div className="relative max-w-6xl mx-auto w-full grid lg:grid-cols-[1fr_420px] gap-16 items-center">

        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <p className="font-mono text-brand text-xs tracking-[5px] uppercase mb-6 opacity-70">
            [01] — hello, world
          </p>

          <h1
            className="font-display leading-[0.88] mb-5 text-foreground"
            style={{ fontSize: 'clamp(4.5rem, 10vw, 9rem)' }}
          >
            Fatiq
            <br />
            <span className="text-brand">Hussnain</span>
          </h1>

          <div className="flex items-center gap-1.5 mb-7 h-6">
            <span className="font-mono text-dark-muted text-sm">~/</span>
            <span className="font-mono text-sm text-foreground">{displayed}</span>
            <span className="w-0.5 h-[18px] bg-brand animate-pulse" />
          </div>

          {/* <p className="font-mono text-dark-muted text-sm leading-7 max-w-sm mb-10">
            Full stack web applications.
            <br />
            Android apps in Kotlin · Cloud on Azure (AZ-900).
          </p> */}

          <div className="flex flex-wrap gap-3 mb-10">
            <Link
              href="/projects"
              className="font-mono text-xs px-6 py-2.5 bg-brand text-dark font-semibold hover:bg-brand/80 transition-colors"
            >
              ./projects
            </Link>
            <Link
              href="/contact"
              className="font-mono text-xs px-6 py-2.5 border border-dark-border text-dark-muted hover:border-brand hover:text-brand transition-all"
            >
              ./contact
            </Link>
            <a
              href="/fatiq-hussnain-cv.pdf"
              download="Fatiq_Hussnain_CV.pdf"
              className="font-mono text-xs px-6 py-2.5 border border-brand/40 text-brand hover:bg-brand/10 transition-all flex items-center gap-2"
            >
              <svg width="11" height="12" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.5 0V8M5.5 8L2 4.5M5.5 8L9 4.5M1 10.5H10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              download cv
            </a>
          </div>

          <div className="flex gap-6">
            {[
              { label: 'github', url: 'https://github.com/fatiq123' },
              { label: 'linkedin', url: 'https://www.linkedin.com/in/fatiq-hussnain-146a32293/' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-dark-muted hover:text-brand transition-colors"
              >
                <span className="text-brand mr-1">⟶</span>{s.label}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right column: Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35, ease: 'easeOut' }}
          className="hidden lg:block"
        >
          <div
            className="rounded-sm border border-dark-border bg-dark-card overflow-hidden"
            style={{ boxShadow: '0 0 60px rgba(245,166,35,0.06), 0 0 0 1px rgba(245,166,35,0.04)' }}
          >
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-dark-border bg-dark">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
              <span className="font-mono text-dark-muted text-xs ml-2 opacity-60">fatiq@dev: ~</span>
            </div>

            {/* Terminal body */}
            <div className="p-4 font-mono text-xs leading-[1.8] min-h-[270px]">
              {terminalLines.slice(0, visibleLines).map((line, i) => (
                <div key={i}>
                  {line.type === 'cmd' && (
                    <p>
                      <span className="text-brand opacity-80">{'$ '}</span>
                      <span className="text-foreground">{line.text.slice(2)}</span>
                    </p>
                  )}
                  {line.type === 'out' && (
                    <p className="text-dark-muted pl-3">{line.text}</p>
                  )}
                  {line.type === 'hash' && (
                    <p className="pl-3">
                      <span className="text-brand opacity-50">{line.text.slice(0, 7)}</span>
                      <span className="text-dark-muted">{line.text.slice(7)}</span>
                    </p>
                  )}
                </div>
              ))}
              {visibleLines < terminalLines.length && (
                <span
                  className="inline-block w-1.5 h-3.5 align-middle animate-pulse"
                  style={{ background: 'var(--brand-color)' }}
                />
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-6">
        <p className="font-mono text-xs tracking-[4px] text-dark-border opacity-40">scroll ↓</p>
      </div>
    </section>
  )
}
