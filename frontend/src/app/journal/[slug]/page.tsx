import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import storiesJson from '../../../../public/data/stories.json'
import { StoriesFileSchema } from '@/lib/schemas'

export function generateStaticParams() {
  const { stories } = StoriesFileSchema.parse(storiesJson)
  return stories.map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return Promise.resolve(params).then((p) => {
    const { stories } = StoriesFileSchema.parse(storiesJson)
    const s = stories.find((x) => x.slug === p.slug)
    return { title: s ? `${s.title} — Journal` : 'Journal' }
  })
}

export default async function JournalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { stories } = StoriesFileSchema.parse(storiesJson)
  const story = stories.find((s) => s.slug === slug)
  if (!story) notFound()

  return (
    <main style={{ padding: '130px 0 90px' }}>
      <div className="wrap">
        <Link className="mlink" href="/#journal">
          ← zurück zum journal
        </Link>
        <p className="kicker" style={{ marginTop: 26 }}>
          <b>journal</b> — {story.date} · {story.category} · {story.tags.join(', ')}
        </p>
        <h1 className="disp" style={{ fontSize: 'clamp(34px,4.5vw,56px)', margin: '0 0 26px' }}>
          {story.title}
        </h1>
        <div className="mdx">
          <MDXRemote source={story.content} />
        </div>
      </div>
    </main>
  )
}