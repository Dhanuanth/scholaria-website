import { client } from '@/sanity/lib/client'
import { PROGRAMME_BY_SLUG_QUERY, ALL_PROGRAMMES_QUERY } from '@/sanity/queries/programmes'
import PhotoCarousel from '@/components/PhotoCarousel'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export const dynamic = 'force-static'

export async function generateStaticParams() {
  'use cache'
  const programmes = await client.fetch(ALL_PROGRAMMES_QUERY)
  return programmes.map((p: { slug: { current: string } }) => ({ slug: p.slug.current }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const programme = await client.fetch(PROGRAMME_BY_SLUG_QUERY, { slug })
  return { title: programme ? `${programme.title} | Scholaria Eduzone` : 'Programme' }
}

async function getProgramme(slug: string) {
  'use cache'
  return client.fetch(PROGRAMME_BY_SLUG_QUERY, { slug })
}

export default async function ProgrammePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const programme = await getProgramme(slug)

  if (!programme) notFound()

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      <Link href="/programmes" className="inline-flex items-center gap-1 text-sm mb-8 transition-colors hover:opacity-70" style={{ color: 'var(--brand)' }}>
        ← Back to Programmes
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Carousel */}
        <div>
          {programme.photos && programme.photos.length > 0 ? (
            <PhotoCarousel photos={programme.photos} />
          ) : (
            <div className="aspect-[4/3] rounded-2xl flex items-center justify-center text-5xl" style={{ background: 'var(--brand-pale)' }}>
              📚
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          {programme.date && (
            <p className="text-sm font-medium text-gray-400 mb-2">{programme.date}</p>
          )}
          <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">{programme.title}</h1>
          <p className="text-gray-600 leading-relaxed mb-6">{programme.shortDescription}</p>

          {programme.fullDescription && (
            <div className="border-t border-gray-100 pt-6">
              <h2 className="font-semibold text-gray-800 mb-3">About this Programme</h2>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">{programme.fullDescription}</p>
            </div>
          )}

          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-block px-6 py-3 rounded-full text-white font-semibold transition-colors hover:opacity-90"
              style={{ background: 'var(--brand)' }}
            >
              Enquire Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
