import { getEquipmentList } from '@/lib/cosmic'
import EquipmentCard from '@/components/EquipmentCard'

export const metadata = {
  title: 'Equipment Rental | Liquid Ingenuity',
  description: 'Browse our catalog of premium dewatering equipment available for rent.',
}

export default async function EquipmentPage() {
  const equipment = await getEquipmentList()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">Equipment Rental</h1>
        <p className="mt-4 text-lg text-gray-600">
          Premium dewatering equipment available for rent — from pumps to filtration systems.
          Reliable, well-maintained, and ready for your next project.
        </p>
      </div>

      {equipment.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {equipment.map((item) => (
            <EquipmentCard key={item.id} equipment={item} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No equipment available yet.</p>
      )}
    </div>
  )
}