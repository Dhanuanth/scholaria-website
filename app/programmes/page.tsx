import { client } from '@/sanity/lib/client'
import { ALL_PROGRAMMES_QUERY } from '@/sanity/queries/programmes'
import ProgrammeCard from '@/components/ProgrammeCard'

export const dynamic = 'force-static'

export const metadata = {
  title: 'Programmes | Scholaria Eduzone',
}

async function getProgrammes() {
  'use cache'
  return client.fetch(ALL_PROGRAMMES_QUERY)
}

export default async function ProgrammesPage() {
  const programmes = await getProgrammes()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Our Programmes</h1>
        <p className="text-gray-500 max-w-xl">
          Each programme is designed with care — blending structured learning with
          hands-on experiences that spark curiosity and build lasting skills.
        </p>
      </div>

      {programmes.length === 0 ? (
        <p className="text-gray-400">No programmes added yet. Check back soon!</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {programmes.map((p: { _id: string; title: string; slug: { current: string }; shortDescription: string; date?: string; coverPhoto?: object }) => (
            <ProgrammeCard key={p._id} programme={p} />
          ))}
        </div>
      )}
    </div>
  )
}
