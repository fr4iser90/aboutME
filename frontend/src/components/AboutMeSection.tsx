'use client'

import { useState, useEffect } from 'react'
import PasswordHintBubble from './PasswordHintBubble'

interface AboutMeSectionProps {
  userData: {
    name: string
    bio: string
    avatar: string
    aboutMe?: {
      content: string
      frontmatter: any
      lastModified: string
    }
    socialLinks?: {
      github: string
      twitter?: string
      website?: string
      linkedin?: string
      email?: string
    }
  } | null
  onAboutMeClick: () => void
}

export default function AboutMeSection({ userData, onAboutMeClick }: AboutMeSectionProps) {
  const [showPasswordHint, setShowPasswordHint] = useState(false)
  const [passwordHint, setPasswordHint] = useState('')

  useEffect(() => {
    const loadPasswordHint = async () => {
      try {
        const response = await fetch('/data/terminal-user-info.json')
        const data = await response.json()
        setPasswordHint(data.password_hint || '')
      } catch (error) {
        console.error('Failed to load password hint:', error)
      }
    }

    loadPasswordHint()
  }, [])

  const handleAvatarClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setShowPasswordHint(true)
  }

  if (!userData?.aboutMe) return null

  const content = userData.aboutMe.content
  const excerpt = content.split('\n').slice(0, 3).join('\n')
  const hasMoreContent = content.length > excerpt.length

  return (
    <div className="flex flex-wrap gap-8 items-start justify-center">
      {/* Poloroid */}
      <div
        className="polaroid taped relative"
        style={{ transform: 'rotate(-2.5deg)', boxShadow: '0 12px 26px rgba(0,0,0,0.35)' }}
      >
        <div className="polaroid__photo cursor-pointer" style={{ height: 150 }} onClick={handleAvatarClick}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={userData.avatar} alt={userData.name} className="w-full h-full object-cover" />
        </div>
        <div className="polaroid__caption">{userData.name}</div>
        <PasswordHintBubble
          isVisible={showPasswordHint}
          onClose={() => setShowPasswordHint(false)}
          passwordHint={passwordHint}
          position="bottom"
        />
      </div>

      {/* Liniertes Notizpapier */}
      <div
        className="paper paper--note"
        style={{ '--rot': '0.8deg', padding: '24px 28px', maxWidth: 520, flex: '1 1 300px' } as React.CSSProperties}
      >
        <p className="ff-hand" style={{ fontSize: '1.15rem', color: 'var(--paper-mu)' }}>
          über mich —
        </p>
        <div style={{ fontSize: '0.88rem', lineHeight: 1.7, marginTop: 10, whiteSpace: 'pre-line' }}>
          {excerpt}
        </div>

        {hasMoreContent && (
          <button onClick={onAboutMeClick} className="btn btn--ink btn--sm" style={{ marginTop: 14 }}>
            Read More
          </button>
        )}

        {userData.socialLinks?.github && (
          <div className="flex gap-4 mt-5">
            <a href={userData.socialLinks.github} target="_blank" rel="noopener noreferrer" className="mono-link">
              github ↗
            </a>
          </div>
        )}
      </div>
    </div>
  )
}