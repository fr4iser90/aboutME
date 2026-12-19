'use client'

import { useState } from 'react'

const LINKS = [
  ['Works', '#works'],
  ['Rack', '#rack'],
  ['Archive', '#archive'],
  ['Skills', '#skills'],
  ['About', '#about'],
  ['Contact', '#contact'],
] as const

export default function Header({ github, contact }: { github: string; contact: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <a className="hdr-logo" href="#top">
          ~/patrick-b<span className="caret">_</span>
        </a>
        <button className="hdr-burger" aria-label="Menü" onClick={() => setOpen(!open)}>
          {open ? 'schließen' : 'menü'}
        </button>
        <nav className={`hdr-nav${open ? ' open' : ''}`}>
          {LINKS.filter(([label]) => label !== 'Contact' || contact).map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href={github} target="_blank" rel="noreferrer">
            github →
          </a>
        </nav>
      </div>
    </header>
  )
}