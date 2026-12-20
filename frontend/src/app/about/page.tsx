import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import Link from 'next/link'
import userJson from '../../../public/data/user.json'
import { UserSchema } from '@/lib/schemas'

export async function generateMetadata(): Promise<Metadata> {
  const user = UserSchema.parse(userJson)
  return { title: `Über mich — ${user.name}` }
}

export default function AboutPage() {
  const user = UserSchema.parse(userJson)
  return (
    <main style={{ padding: '130px 0 90px' }}>
      <div className="wrap">
        <Link className="mlink" href="/">
          ← zurück zum archiv
        </Link>
        <p className="kicker" style={{ marginTop: 26 }}>
          <b>05</b> — über mich (de) · quelle: content/about_ger.md ·{' '}
          <a href="/about/en" className="mlink">
            english →
          </a>
        </p>
        <div className="mdx">
          <MDXRemote source={user.aboutMe?.content || ''} />
        </div>
      </div>
    </main>
  )
}