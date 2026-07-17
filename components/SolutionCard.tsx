import Link from 'next/link'
import type { Solution } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function SolutionCard({ solution }: { solution: Solution }) {
  const name = getMetafieldValue(solution.metadata?.name) || solution.title
  const description = getMetafieldValue(solution.metadata?.short_description)
  const industry = getMetafieldValue(solution.metadata?.industry)
  const image = solution.metadata?.featured_image

  return (
    <Link
      href={`/solutions/${solution.slug}`}
      className="group block bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-xl hover:border-brand-300 transition-all"
    >
      {image && (
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={`${image.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
            alt={name}
            width={400}
            height={250}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-6">
        {industry && (
          <span className="inline-block text-xs font-semibold text-brand-600 uppercase tracking-wide mb-2">
            {industry}
          </span>
        )}
        <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
          {name}
        </h3>
        {description && (
          <p className="mt-2 text-sm text-gray-600 line-clamp-3">{description}</p>
        )}
        <span className="mt-4 inline-flex items-center text-sm font-medium text-brand-600">
          Learn more
          <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  )
}