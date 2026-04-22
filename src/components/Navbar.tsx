'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { NavLink } from '@/types'
import ThemeToggle from '@/components/ThemeToggle'

const navLinks: NavLink[] = [
  { label: 'home', href: '/' },
  { label: 'about', href: '/about' },
  { label: 'experience', href: '/experience' },
  { label: 'skills', href: '/skills' },
  { label: 'projects', href: '/projects' },
  { label: 'education', href: '/education' },
  { label: 'contact', href: '/contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark/90 backdrop-blur-md border-b border-dark-border">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link href="/" className="font-mono text-sm group flex items-center gap-0">
          <span className="text-dark-muted opacity-50">~/</span>
          <span className="text-foreground group-hover:text-brand transition-colors">fatiq</span>
          <span className="text-brand animate-pulse">▋</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-mono text-xs transition-colors relative ${
                pathname === link.href ? 'text-brand' : 'text-dark-muted hover:text-foreground'
              }`}
            >
              <span className="text-brand opacity-25 mr-0.5 text-[10px]">
                {String(i + 1).padStart(2, '0')}.
              </span>
              {link.label}
              {pathname === link.href && (
                <span className="absolute -bottom-px left-0 right-0 h-px bg-brand opacity-50" />
              )}
            </Link>
          ))}
          <ThemeToggle />
        </div>

        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            className="font-mono text-sm text-dark-muted hover:text-brand transition-colors"
            aria-label="Toggle menu"
          >
            {open ? '[×]' : '[≡]'}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-dark border-t border-dark-border px-6 py-5 flex flex-col gap-3">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`font-mono text-sm transition-colors ${
                pathname === link.href ? 'text-brand' : 'text-dark-muted'
              }`}
            >
              <span className="text-brand opacity-25 text-xs mr-1">
                {String(i + 1).padStart(2, '0')}.
              </span>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
