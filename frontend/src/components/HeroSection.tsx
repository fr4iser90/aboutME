import Image from 'next/image'

interface UserData {
  username: string
  name: string
  bio: string
  avatar: string
  location: string
  followers: number
  publicRepos: number
}

interface HeroSectionProps {
  userData: UserData | null
}

export default function HeroSection({ userData }: HeroSectionProps) {
  if (!userData) return null

  return (
    <section className="px-6 pt-36 pb-16">
      <div className="max-w-5xl mx-auto flex flex-wrap items-start justify-center gap-10">
        {/* Poloroid mit Avatar */}
        <div
          className="polaroid taped"
          style={{ transform: 'rotate(-3deg)', boxShadow: '0 12px 26px rgba(0,0,0,0.35)' }}
        >
          <div className="polaroid__photo" style={{ height: 150 }}>
            <Image
              src={userData.avatar}
              alt={userData.name}
              width={192}
              height={150}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="polaroid__caption">patrick & co.</div>
        </div>

        {/* Index-Karte */}
        <div
          className="paper"
          style={{
            '--rot': '1.2deg',
            padding: '26px 30px',
            maxWidth: 400,
            flex: '1 1 260px',
          } as React.CSSProperties}
        >
          <div
            className="stamp"
            style={{
              position: 'absolute',
              top: -16,
              right: 16,
              width: 88,
              height: 88,
              fontSize: '0.52rem',
              background: 'rgba(22,19,16,0.04)',
            }}
          >
            SELF-
            <br />
            HOSTED
            <br />
            ARCHIVE
          </div>

          <p className="kicker">Creative Archive — № 001</p>
          <h1 className="ff-display" style={{ fontSize: '2.6rem', fontWeight: 700, margin: '10px 0 4px', lineHeight: 1.1 }}>
            {userData.name}
          </h1>
          <p className="ff-hand" style={{ fontSize: '1.15rem', color: 'var(--paper-mu)' }}>
            homelab, code & co. — alles selbst gebaut
          </p>
          <p style={{ fontSize: '0.85rem', color: 'var(--paper-mu)', marginTop: 12 }}>
            {userData.publicRepos} repositories · {userData.followers} followers
            {userData.location ? ` · ${userData.location}` : ''}
          </p>

          <div className="flex gap-3 mt-5 flex-wrap">
            <a href="#projects" className="btn btn--stamp">
              View Projects
            </a>
            <a href="#contact" className="btn btn--ink">
              Get in Touch
            </a>
          </div>
        </div>

        {/* Slot für Hunde-Fotos (kommen später) */}
        <div
          className="polaroid"
          style={{ transform: 'rotate(2.5deg)', boxShadow: '0 12px 26px rgba(0,0,0,0.35)' }}
        >
          <div className="polaroid__photo polaroid__photo--slot" style={{ height: 150 }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8a8474" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          </div>
          <div className="polaroid__caption">Hundefotos folgen</div>
        </div>
      </div>
    </section>
  )
}