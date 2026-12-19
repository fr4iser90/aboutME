'use client'

import { useEffect, useRef, useState } from 'react'
import Terminal from './Terminal'

export default function TerminalGate() {
  const [open, setOpen] = useState(false)
  const btnRef = useRef<HTMLButtonElement>(null)

  // Hint-Glow: das Gimmick soll gefunden werden können, ohne laut zu sein.
  useEffect(() => {
    const t = setTimeout(() => btnRef.current?.classList.add('terminal-hint-glow'), 12000)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <footer className="ftr">
        <div className="wrap ftr-in">
          <span>© 2026 patrick b. — static archive · next.js · docker · nixos</span>
          <span className="flex items-center gap-4">
            <a className="mlink" href="https://github.com/fr4iser90" target="_blank" rel="noreferrer">
              github →
            </a>
            <button
              ref={btnRef}
              className="footer-terminal-btn terminal-ghost"
              aria-label="Verstecktes Terminal"
              onClick={() => setOpen(true)}
            >
              ···
            </button>
          </span>
        </div>
      </footer>
      <Terminal open={open} onClose={() => setOpen(false)} />
    </>
  )
}