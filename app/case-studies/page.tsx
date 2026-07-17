import { getCaseStudies } from '@/lib/cosmic'
import CaseStudyCard from '@/components/CaseStudyCard'

export const metadata = {
  title: 'Case Studies | Liquid Ingenuity',
  description: 'Real-world dewatering project success stories.',
}

export default async function CaseStudiesPage() {
  const caseStudies = await getCaseStudies()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">Case Studies</h1>
        <p className="mt-4 text-lg text-gray-600">
          Explore how Liquid Ingenuity has delivered measurable results for clients
          across challenging water management projects.
        </p>
      </div>

      {caseStudies.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((caseStudy) => (
            <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No case studies available yet.</p>
      )}
    </div>
  )
}