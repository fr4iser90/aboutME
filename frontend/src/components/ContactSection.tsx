interface UserData {
  username: string
  name: string
  location: string
}

interface ContactSectionProps {
  userData: UserData | null
}

export default function ContactSection({ userData }: ContactSectionProps) {
  if (!userData) return null

  return (
    <div
      className="paper ticket"
      style={{
        '--rot': '-0.8deg',
        maxWidth: 520,
        margin: '0 auto',
        padding: '36px 34px',
        textAlign: 'center',
      } as React.CSSProperties}
    >
      <p className="ff-hand" style={{ fontSize: '1.3rem', color: 'var(--paper-mu)' }}>
        interests? —
      </p>
      <h3 className="ff-display" style={{ fontSize: '1.9rem', fontWeight: 700, margin: '4px 0 10px' }}>
        Sag Hallo.
      </h3>
      <p style={{ fontSize: '0.85rem', color: 'var(--paper-mu)' }}>
        Ob Projekt, Feedback oder einfach Grüezi — mein Postfach ist offen.
      </p>

      <div className="flex justify-center gap-3 mt-6 flex-wrap">
        <a
          href={`https://github.com/${userData.username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--stamp"
        >
          GitHub ↗
        </a>
        <a href="mailto:contact@fr4iser.com" className="btn btn--ink">
          Email
        </a>
      </div>

      <p className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--paper-mu)', marginTop: 18, letterSpacing: '0.14em' }}>
        ADMIT ONE — HOMELAB TOUR
      </p>
    </div>
  )
}