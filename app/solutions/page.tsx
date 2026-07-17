import { getSolutions } from '@/lib/cosmic'
import SolutionCard from '@/components/SolutionCard'

export const metadata = {
  title: 'Solutions | Liquid Ingenuity',
  description: 'Explore our range of engineered dewatering solutions.',
}

export default async function SolutionsPage() {
  const solutions = await getSolutions()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
          Dewatering Solutions
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Engineered water management systems designed to deliver reliable performance
          across a wide range of industries and applications.
        </p>
      </div>

      {solutions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution) => (
            <SolutionCard key={solution.id} solution={solution} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No solutions available yet.</p>
      )}
    </div>
  )
}