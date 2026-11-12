import Link from 'next/link'
import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'

interface Programme {
  _id: string
  title: string
  slug: { current: string }
  shortDescription: string
  date?: string
  coverPhoto?: object
}

export default function ProgrammeCard({ programme }: { programme: Programme }) {
  const { title, slug, shortDescription, date, coverPhoto } = programme

  return (
    <Link
      href={`/programmes/${slug.current}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100"
    >
      <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
        {coverPhoto ? (
          <Image
            src={urlFor(coverPhoto).width(600).height(450).fit('crop').url()}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'var(--brand-pale)' }}>
            <span className="text-4xl">📚</span>
          </div>
        )}
      </div>
      <div className="p-5">
        {date && <p className="text-xs text-gray-400 mb-1 font-medium">{date}</p>}
        <h3 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-[var(--brand)] transition-colors leading-snug">
          {title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">{shortDescription}</p>
        <span className="inline-block mt-4 text-sm font-semibold" style={{ color: 'var(--brand)' }}>
          Learn more →
        </span>
      </div>
    </Link>
  )
}
