'use client'

import { useState } from 'react'

const NAV_ITEMS = [
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header
      className="fixed top-0 inset-x-0 z-40"
      style={{
        background: 'rgba(22, 19, 16, 0.85)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--desk-bd)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-mono text-sm font-semibold tracking-tight"
          style={{ color: 'var(--desk-text)' }}
          aria-label="Back to top"
        >
          <span style={{ color: 'var(--accent)' }}>~/</span>patrick-b
        </button>

        <div className="hidden md:flex items-center gap-7">
          <nav className="flex items-center gap-6" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => goTo(item.id)}
                className="font-mono text-xs"
                style={{ color: 'var(--desk-mu)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--desk-mu)')}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <a
            href="https://github.com/fr4iser90"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs"
            style={{ color: 'var(--desk-mu)' }}
          >
            github.com/fr4iser90 ↗
          </a>
        </div>

        <button
          className="md:hidden p-2"
          style={{ color: 'var(--desk-text)' }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav
          className="md:hidden px-6 py-4 flex flex-col gap-3"
          style={{ borderTop: '1px solid var(--desk-bd)', background: 'rgba(22,19,16,0.97)' }}
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => goTo(item.id)}
              className="text-left font-mono text-xs"
              style={{ color: 'var(--desk-mu)' }}
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://github.com/fr4iser90"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs"
            style={{ color: 'var(--desk-mu)' }}
          >
            github.com/fr4iser90 ↗
          </a>
        </nav>
      )}
    </header>
  )
}