import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { ALL_PROGRAMMES_QUERY } from '@/sanity/queries/programmes'
import ProgrammeCard from '@/components/ProgrammeCard'

export const dynamic = 'force-static'

async function getProgrammes() {
  'use cache'
  return client.fetch(ALL_PROGRAMMES_QUERY)
}

export default async function Home() {
  const programmes = await getProgrammes()

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-24 px-4 sm:px-6 text-center" style={{ background: 'linear-gradient(135deg, var(--brand-dark) 0%, var(--brand) 60%, var(--brand-light) 100%)' }}>
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-semibold tracking-widest uppercase text-purple-200 mb-4">
            Education | Creation | Exploration
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            Building Scholars<br />of the Future
          </h1>
          <p className="text-lg text-purple-100 max-w-xl mx-auto mb-10">
            At Scholaria Eduzone, we nurture young minds through experiential learning,
            creative exploration, and life-skills development — empowering the next generation
            to learn, grow, and lead.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/programmes"
              className="inline-block px-8 py-3 bg-white font-semibold rounded-full transition-colors hover:bg-purple-50"
              style={{ color: 'var(--brand)' }}
            >
              Our Programmes
            </Link>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Programmes preview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Our Programmes</h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Hands-on, meaningful experiences designed to spark curiosity and build confidence in children.
          </p>
        </div>

        {programmes.length === 0 ? (
          <p className="text-center text-gray-400">Programmes coming soon.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {programmes.map((p: { _id: string; title: string; slug: { current: string }; shortDescription: string; date?: string; coverPhoto?: object }) => (
              <ProgrammeCard key={p._id} programme={p} />
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <Link
            href="/programmes"
            className="inline-block px-6 py-3 rounded-full font-medium text-white transition-colors hover:opacity-90"
            style={{ background: 'var(--brand)' }}
          >
            View All Programmes
          </Link>
        </div>
      </section>

      {/* About strip */}
      <section className="py-16 px-4 sm:px-6" style={{ background: 'var(--brand-pale)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--brand-dark)' }}>Who We Are</h2>
          <p className="text-gray-700 text-lg leading-relaxed max-w-2xl mx-auto">
            Scholaria Eduzone is an educational initiative dedicated to shaping well-rounded young scholars.
            Through structured programmes in life skills, creative arts, and general awareness, we create
            environments where children discover, explore, and thrive.
          </p>
          <div className="flex justify-center gap-10 mt-10 flex-wrap">
            <div className="text-center">
              <div className="text-3xl font-bold" style={{ color: 'var(--brand)' }}>3+</div>
              <div className="text-sm text-gray-500 mt-1">Programmes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold" style={{ color: 'var(--brand)' }}>100+</div>
              <div className="text-sm text-gray-500 mt-1">Young Scholars</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold" style={{ color: 'var(--brand)' }}>∞</div>
              <div className="text-sm text-gray-500 mt-1">Curiosity</div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
