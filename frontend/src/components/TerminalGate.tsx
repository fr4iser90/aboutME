'use client'

import { useEffect, useRef, useState } from 'react'
import Terminal from './Terminal'
import { initTerminalHints, stopTerminalHints } from '@/lib/terminalHint'

export default function TerminalGate({
  userData,
  github,
}: {
  userData: { name: string; username: string } | null
  github: string
}) {
  const [open, setOpen] = useState(false)
  const btnRef = useRef<HTMLButtonElement>(null)

  // Hint-System wie in der alten Version: dezenter Glow auf dem Footer-Button
  useEffect(() => {
    initTerminalHints({
      initialDelay: 60000,
      repeatInterval: 180000,
      animationDuration: 2000,
      maxHints: 3,
    })
    return () => stopTerminalHints()
  }, [])

  return (
    <>
      <footer className="ftr">
        <div className="wrap ftr-in">
          <span>© 2026 {userData?.name ?? 'archiv'} — static archive · next.js · docker</span>
          <span className="flex items-center gap-4">
            <a className="mlink" href={github} target="_blank" rel="noreferrer">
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
      <Terminal userData={userData} isOpen={open} onClose={() => setOpen(false)} />
    </>
  )
}