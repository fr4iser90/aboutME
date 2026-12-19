interface UserData {
  name: string
}

interface FooterProps {
  userData: UserData | null
  onTerminalOpen: () => void
}

export default function Footer({ userData, onTerminalOpen }: FooterProps) {
  if (!userData) return null

  return (
    <footer style={{ borderTop: '1px solid var(--desk-bd)' }} className="px-6 py-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 font-mono text-xs" style={{ color: 'var(--desk-mu)' }}>
        <span>© 2026 {userData.name} · Built with Next.js</span>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/fr4iser90"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--desk-mu)' }}
          >
            github.com/fr4iser90 ↗
          </a>
          {/* Versteckter CTF-Trigger: unsichtbar bis Hover; das Hint-System
              lässt ihn nach 1 Minute subtil aufleuchten. */}
          <button
            onClick={onTerminalOpen}
            className="footer-terminal-btn terminal-ghost"
            aria-label="Open terminal"
            title=""
          >
            &gt;_
          </button>
        </div>
      </div>
    </footer>
  )
}