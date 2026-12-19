'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

interface UserInfo {
  user?: string
  sudoPassword?: string
  flag?: string
}

interface Line {
  text: string
  cls?: string
}

type FS =
  | { type: 'dir'; children: Record<string, FS> }
  | { type: 'file'; content: string }

const dir = (children: Record<string, FS>): FS => ({ type: 'dir', children })
const file = (content: string): FS => ({ type: 'file', content })

export default function Terminal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [info, setInfo] = useState<UserInfo>({})
  const [lines, setLines] = useState<Line[]>([])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [histIdx, setHistIdx] = useState(-1)
  const [root, setRoot] = useState(false)
  const pendingRef = useRef<string | null>(null)
  const outRef = useRef<HTMLDivElement>(null)
  const inRef = useRef<HTMLInputElement>(null)

  const user = info.user || 'patrick'
  const pw = info.sudoPassword || 'nixos'

  const fs = useMemo<FS>(
    () =>
      dir({
        home: dir({
          [user]: dir({
            'notes.txt': file(
              [
                'notizen — ctf',
                'das root-flaggt liegt unter /root/flag.txt.',
                'sudo braucht das passwort aus ~/.user/.archive/key.txt.',
                'und ja: ls -a zeigt versteckte ordner.',
              ].join('\n')
            ),
            '.archive': dir({ 'key.txt': file(`sudo passwort: ${pw}`) }),
            projects: dir({
              'aboutme.txt': file('diese seite. meta.'),
              'ncc.txt': file('nixos control center — läuft auf jeder maschine.'),
            }),
          }),
        }),
        root: dir({ 'flag.txt': file(info.flag || 'CTF{y0u_r34d_th3_4rch1v3}') }),
        etc: dir({ motd: file('archive-terminal v2 — ctf mode') }),
      }),
    [user, pw, info.flag]
  )

  useEffect(() => {
    if (!open) return
    fetch('/data/terminal-user-info.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => j && setInfo(j))
      .catch(() => null)
    setLines([
      { text: 'archive-terminal v2 — ctf mode', cls: 'dim' },
      { text: 'dieses terminal existiert nur, wenn man es findet. tip: help', cls: 'dim' },
    ])
    setTimeout(() => inRef.current?.focus(), 50)
  }, [open])

  useEffect(() => {
    outRef.current?.scrollTo({ top: outRef.current.scrollHeight })
  }, [lines, open])

  if (!open) return null

  const homeOf = (): FS | null => {
    const top = fs.type === 'dir' ? fs.children.home : undefined
    const u = top && top.type === 'dir' ? top.children[user] : undefined
    return u ?? null
  }

  const resolve = (p: string): FS | null => {
    const home = homeOf()
    if (!p || p === '.' || p === '~' || p === `/home/${user}`) return home
    let node: FS | null = fs
    if (p.startsWith('/')) {
      for (const part of p.split('/').filter(Boolean)) {
        if (!node || node.type !== 'dir') return null
        node = node.children[part] ?? null
      }
      return node
    }
    node = home
    const rel = p.startsWith('~/') ? p.slice(2) : p
    for (const part of rel.split('/').filter(Boolean)) {
      if (!node || node.type !== 'dir') return null
      node = node.children[part] ?? null
    }
    return node
  }

  const push = (text: string, cls?: string) => setLines((l) => [...l, { text, cls }])

  const run = (raw: string) => {
    const cmd = raw.trim()
    push(`${root ? 'root@core' : `${user}@archive`}:~$ ${cmd}`)
    if (!cmd) return
    setHistory((h) => [cmd, ...h])

    // sudo-passwort abwarten (ref, damit run(saved) direkt danach normal weiterläuft)
    if (pendingRef.current) {
      const saved = pendingRef.current
      pendingRef.current = null
      if (cmd === pw) {
        setRoot(true)
        push('sudo ok — willkommen zurück, root.', 'ok')
        run(saved)
      } else {
        push('falsches passwort. hint: lies ~/.user/.archive/key.txt', 'err')
      }
      return
    }

    const [name, ...args] = cmd.split(/\s+/)
    const showHidden = args.includes('-a')
    const rest = args.filter((a) => a !== '-a')

    switch (name) {
      case 'help':
        push('befehle: help ls cd cat pwd whoami uname echo sudo hint history clear exit')
        break
      case 'ls': {
        const target = resolve(rest[0] || '.')
        if (!target || target.type !== 'dir') return push(`ls: ${rest[0]}: kein verzeichnis`, 'err')
        const keys = Object.keys(target.children).filter((k) => showHidden || !k.startsWith('.'))
        push(keys.length ? keys.join('  ') : '(leer)')
        break
      }
      case 'cd':
        push(rest[0] ? `cd: ${rest[0]} — in diesem archiv bleibt man zuhause.` : '')
        break
      case 'cat': {
        if (!rest[0]) return push('cat: pfad fehlt. tip: ls -a')
        const node = resolve(rest[0])
        if (!node) return push(`cat: ${rest[0]}: nicht gefunden`, 'err')
        if (node.type === 'file') push(node.content)
        else push(`cat: ${rest[0]}: ist ein verzeichnis`, 'err')
        break
      }
      case 'pwd':
        push(root ? '/root' : `/home/${user}`)
        break
      case 'whoami':
        push(root ? 'root' : user)
        break
      case 'uname':
        push('nixos 25.05 (x86_64) — archive kernel')
        break
      case 'echo':
        push(rest.join(' '))
        break
      case 'sudo': {
        if (root) return push('du bist bereits root.')
        if (!rest.length) return push('usage: sudo <befehl>')
        pendingRef.current = rest.join(' ')
        push(`passwort für ${user}:`)
        break
      }
      case 'hint':
        push('ctf: erst ls -a, dann key lesen, dann sudo.', 'dim')
        break
      case 'history':
        push([...history].reverse().join('\n') || '(leer)')
        break
      case 'clear':
        setLines([])
        break
      case 'exit':
        onClose()
        break
      default:
        push(`${name}: command not found — tip: help`, 'err')
    }
  }

  return (
    <div className="term" role="dialog" aria-label="Hidden terminal">
      <div className="term-bar">
        <span>{root ? 'root@core — ESCALATED' : `${user}@archive — ctf`}</span>
        <button onClick={onClose}>[esc] close</button>
      </div>
      <div className="term-out" ref={outRef}>
        {lines.map((l, i) => (
          <div key={i} className={l.cls}>
            {l.text}
          </div>
        ))}
      </div>
      <form
        className="term-in"
        onSubmit={(e) => {
          e.preventDefault()
          run(input)
          setInput('')
          setHistIdx(-1)
        }}
      >
        <span>{root ? 'root@core #' : `${user}@archive ~ $`}</span>
        <input
          ref={inRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') onClose()
            if (e.key === 'ArrowUp') {
              const next = Math.min(histIdx + 1, history.length - 1)
              setHistIdx(next)
              setInput(history[next] || '')
            }
            if (e.key === 'ArrowDown') {
              const next = Math.max(histIdx - 1, -1)
              setHistIdx(next)
              setInput(next === -1 ? '' : history[next])
            }
          }}
          aria-label="Terminal Eingabe"
          autoComplete="off"
        />
      </form>
    </div>
  )
}