import Link from 'next/link'
import type { CaseStudy } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const title = getMetafieldValue(caseStudy.metadata?.title) || caseStudy.title
  const client = getMetafieldValue(caseStudy.metadata?.client)
  const location = getMetafieldValue(caseStudy.metadata?.location)
  const image = caseStudy.metadata?.featured_image

  return (
    <Link
      href={`/case-studies/${caseStudy.slug}`}
      className="group block bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-xl hover:border-brand-300 transition-all"
    >
      {image && (
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={`${image.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
            alt={title}
            width={400}
            height={250}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-6">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
          {client && <span className="font-semibold text-brand-600">{client}</span>}
          {location && <span>• {location}</span>}
        </div>
        <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
          {title}
        </h3>
        <span className="mt-4 inline-flex items-center text-sm font-medium text-brand-600">
          Read case study
          <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  )
}