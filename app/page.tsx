import Link from 'next/link'
import { getPage, getSolutions, getCaseStudies } from '@/lib/cosmic'
import Hero from '@/components/Hero'
import SolutionCard from '@/components/SolutionCard'
import CaseStudyCard from '@/components/CaseStudyCard'

export default async function HomePage() {
  const [page, solutions, caseStudies] = await Promise.all([
    getPage('home'),
    getSolutions(),
    getCaseStudies(),
  ])

  const featuredSolutions = solutions.slice(0, 3)
  const featuredCaseStudies = caseStudies.slice(0, 3)

  return (
    <>
      <Hero page={page} />

      {/* Solutions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              Dewatering Solutions
            </h2>
            <p className="mt-3 text-gray-600 max-w-2xl">
              Purpose-built water management systems engineered for performance and reliability.
            </p>
          </div>
          <Link
            href="/solutions"
            className="hidden md:inline-flex text-brand-600 font-medium hover:underline"
          >
            View all →
          </Link>
        </div>

        {featuredSolutions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredSolutions.map((solution) => (
              <SolutionCard key={solution.id} solution={solution} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No solutions available yet.</p>
        )}
      </section>

      {/* Case Studies */}
      {featuredCaseStudies.length > 0 && (
        <section className="bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                  Proven Results
                </h2>
                <p className="mt-3 text-gray-600 max-w-2xl">
                  See how we've helped clients tackle their toughest water challenges.
                </p>
              </div>
              <Link
                href="/case-studies"
                className="hidden md:inline-flex text-brand-600 font-medium hover:underline"
              >
                View all →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCaseStudies.map((caseStudy) => (
                <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-brand-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Ready to start your project?
          </h2>
          <p className="mt-4 text-lg text-brand-100 max-w-2xl mx-auto">
            Get a custom quote for equipment rental and dewatering solutions tailored to your needs.
          </p>
          <Link
            href="/quote"
            className="mt-8 inline-flex bg-brand-500 hover:bg-brand-400 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </>
  )
}