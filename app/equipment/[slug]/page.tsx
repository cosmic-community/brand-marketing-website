// app/equipment/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getEquipment } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function EquipmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const equipment = await getEquipment(slug)

  if (!equipment) {
    notFound()
  }

  const name = getMetafieldValue(equipment.metadata?.name) || equipment.title
  const model = getMetafieldValue(equipment.metadata?.model_number)
  const description = getMetafieldValue(equipment.metadata?.description)
  const category = getMetafieldValue(equipment.metadata?.category)
  const specifications = getMetafieldValue(equipment.metadata?.specifications)
  const dailyRate = equipment.metadata?.daily_rate
  const weeklyRate = equipment.metadata?.weekly_rate
  const available = equipment.metadata?.available
  const image = equipment.metadata?.image
  const gallery = equipment.metadata?.gallery

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/equipment" className="text-brand-600 font-medium hover:underline">
        ← Back to Equipment
      </Link>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          {image && (
            <div className="rounded-xl overflow-hidden bg-gray-100 aspect-[4/3]">
              <img
                src={`${image.imgix_url}?w=1200&h=900&fit=crop&auto=format,compress`}
                alt={name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          {gallery && gallery.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-3">
              {gallery.slice(0, 3).map((img, index) => (
                <div key={index} className="rounded-lg overflow-hidden bg-gray-100 aspect-square">
                  <img
                    src={`${img.imgix_url}?w=400&h=400&fit=crop&auto=format,compress`}
                    alt={`${name} gallery ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center gap-3">
            {category && (
              <span className="text-xs font-semibold text-brand-600 uppercase tracking-wide">
                {category}
              </span>
            )}
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}
            >
              {available ? 'Available' : 'Rented'}
            </span>
          </div>

          <h1 className="mt-3 text-3xl md:text-4xl font-extrabold text-gray-900">{name}</h1>
          {model && <p className="mt-2 text-gray-500">Model: {model}</p>}

          {(typeof dailyRate === 'number' || typeof weeklyRate === 'number') && (
            <div className="mt-6 flex gap-8">
              {typeof dailyRate === 'number' && (
                <div>
                  <p className="text-2xl font-bold text-brand-700">
                    ${dailyRate.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500">per day</p>
                </div>
              )}
              {typeof weeklyRate === 'number' && (
                <div>
                  <p className="text-2xl font-bold text-brand-700">
                    ${weeklyRate.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500">per week</p>
                </div>
              )}
            </div>
          )}

          {description && (
            <div className="mt-6">
              <div
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            </div>
          )}

          <Link
            href="/quote"
            className="mt-8 inline-flex bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Request This Equipment
          </Link>
        </div>
      </div>

      {specifications && (
        <div className="mt-12 bg-gray-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Specifications</h2>
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: specifications }}
          />
        </div>
      )}
    </div>
  )
}