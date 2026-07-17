// app/solutions/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getSolution } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const solution = await getSolution(slug)

  if (!solution) {
    notFound()
  }

  const name = getMetafieldValue(solution.metadata?.name) || solution.title
  const shortDescription = getMetafieldValue(solution.metadata?.short_description)
  const overview = getMetafieldValue(solution.metadata?.overview)
  const keyBenefits = getMetafieldValue(solution.metadata?.key_benefits)
  const industry = getMetafieldValue(solution.metadata?.industry)
  const image = solution.metadata?.featured_image

  return (
    <div>
      {image && (
        <div className="relative h-72 md:h-96 overflow-hidden bg-brand-950">
          <img
            src={`${image.imgix_url}?w=2400&h=800&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950 to-transparent" />
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/solutions" className="text-brand-600 font-medium hover:underline">
          ← Back to Solutions
        </Link>

        {industry && (
          <span className="inline-block mt-6 text-xs font-semibold text-brand-600 uppercase tracking-wide">
            {industry}
          </span>
        )}
        <h1 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900">{name}</h1>
        {shortDescription && (
          <p className="mt-4 text-lg text-gray-600">{shortDescription}</p>
        )}

        {overview && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
            <div
              className="prose prose-lg max-w-none prose-headings:text-gray-900"
              dangerouslySetInnerHTML={{ __html: overview }}
            />
          </div>
        )}

        {keyBenefits && (
          <div className="mt-10 bg-brand-50 border border-brand-100 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Benefits</h2>
            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: keyBenefits }}
            />
          </div>
        )}

        <div className="mt-12 text-center bg-gray-50 rounded-xl p-8">
          <h3 className="text-xl font-bold text-gray-900">Interested in this solution?</h3>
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