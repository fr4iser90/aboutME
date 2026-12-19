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
      className="paper taped"
      style={{
        '--rot': '-0.6deg',
        maxWidth: 560,
        margin: '0 auto',
        padding: '34px 30px',
        textAlign: 'center',
      } as React.CSSProperties}
    >
      <p className="ff-hand" style={{ fontSize: '1.3rem', color: 'var(--paper-mu)' }}>
        interests? —
      </p>
      <h3 className="ff-display" style={{ fontSize: '1.7rem', fontWeight: 700, margin: '4px 0 10px' }}>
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
    </div>
  )
}