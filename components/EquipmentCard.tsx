import Link from 'next/link'
import type { Equipment } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function EquipmentCard({ equipment }: { equipment: Equipment }) {
  const name = getMetafieldValue(equipment.metadata?.name) || equipment.title
  const category = getMetafieldValue(equipment.metadata?.category)
  const model = getMetafieldValue(equipment.metadata?.model_number)
  const dailyRate = equipment.metadata?.daily_rate
  const available = equipment.metadata?.available
  const image = equipment.metadata?.image

  return (
    <Link
      href={`/equipment/${equipment.slug}`}
      className="group block bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-xl hover:border-brand-300 transition-all"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        {image && (
          <img
            src={`${image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
            alt={name}
            width={400}
            height={300}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}
        <span
          className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full ${
            available
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {available ? 'Available' : 'Rented'}
        </span>
      </div>
      <div className="p-6">
        {category && (
          <span className="inline-block text-xs font-semibold text-brand-600 uppercase tracking-wide mb-1">
            {category}
          </span>
        )}
        <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
          {name}
        </h3>
        {model && <p className="text-sm text-gray-500 mt-1">Model: {model}</p>}
        {typeof dailyRate === 'number' && (
          <p className="mt-3 text-brand-700 font-bold">
            ${dailyRate.toLocaleString()}
            <span className="text-sm font-normal text-gray-500"> / day</span>
          </p>
        )}
      </div>
    </Link>
  )
}