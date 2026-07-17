// app/case-studies/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCaseStudy } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const caseStudy = await getCaseStudy(slug)

  if (!caseStudy) {
    notFound()
  }

  const title = getMetafieldValue(caseStudy.metadata?.title) || caseStudy.title
  const client = getMetafieldValue(caseStudy.metadata?.client)
  const location = getMetafieldValue(caseStudy.metadata?.location)
  const challenge = getMetafieldValue(caseStudy.metadata?.challenge)
  const solutionProvided = getMetafieldValue(caseStudy.metadata?.solution_provided)
  const results = getMetafieldValue(caseStudy.metadata?.results)
  const image = caseStudy.metadata?.featured_image
  const relatedSolution = caseStudy.metadata?.related_solution

  return (
    <div>
      {image && (
        <div className="relative h-72 md:h-96 overflow-hidden bg-brand-950">
          <img
            src={`${image.imgix_url}?w=2400&h=800&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950 to-transparent" />
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/case-studies" className="text-brand-600 font-medium hover:underline">
          ← Back to Case Studies
        </Link>

        <div className="flex items-center gap-3 text-sm text-gray-500 mt-6">
          {client && <span className="font-semibold text-brand-600">{client}</span>}
          {location && <span>• {location}</span>}
        </div>
        <h1 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900">{title}</h1>

        {challenge && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">The Challenge</h2>
            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: challenge }}
            />
          </div>
        )}

        {solutionProvided && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Solution</h2>
            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: solutionProvided }}
            />
          </div>
        )}

        {results && (
          <div className="mt-10 bg-green-50 border border-green-100 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Results</h2>
            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: results }}
            />
          </div>
        )}

        {relatedSolution && relatedSolution.slug && (
          <div className="mt-12">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Related Solution</h3>
            <Link
              href={`/solutions/${relatedSolution.slug}`}
              className="inline-flex items-center text-brand-600 font-medium hover:underline"
            >
              {getMetafieldValue(relatedSolution.metadata?.name) || relatedSolution.title} →
            </Link>
          </div>
        )}

        <div className="mt-12 text-center bg-gray-50 rounded-xl p-8">
          <h3 className="text-xl font-bold text-gray-900">Have a similar challenge?</h3>
          <Link
            href="/quote"
            className="mt-4 inline-flex bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </div>
  )
}