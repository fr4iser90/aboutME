import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import Link from 'next/link'
import userJson from '../../../../public/data/user.json'
import { UserSchema } from '@/lib/schemas'

export async function generateMetadata(): Promise<Metadata> {
  const user = UserSchema.parse(userJson)
  return { title: `About — ${user.name}` }
}

export default function AboutEnPage() {
  const user = UserSchema.parse(userJson)
  return (
    <main style={{ padding: '130px 0 90px' }}>
      <div className="wrap">
        <Link className="mlink" href="/about">
          ← zurück
        </Link>
        <p className="kicker" style={{ marginTop: 26 }}>
          <b>05</b> — about (en) · source: content/about.md ·{' '}
          <a href="/about" className="mlink">
            deutsch →
          </a>
        </p>
        <div className="mdx">
          <MDXRemote source={user.aboutMe?.aboutEn || ''} />
        </div>
      </div>
    </main>
  )
}