import Link from 'next/link'
import type { Page } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function Hero({ page }: { page: Page | null }) {
  const heading = getMetafieldValue(page?.metadata?.hero_heading) || 'Advanced Dewatering Solutions'
  const subheading =
    getMetafieldValue(page?.metadata?.hero_subheading) ||
    'Engineered water management systems and premium equipment rental for the toughest projects.'
  const ctaText = getMetafieldValue(page?.metadata?.cta_text) || 'Request a Quote'
  const ctaLink = getMetafieldValue(page?.metadata?.cta_link) || '/quote'
  const heroImage = page?.metadata?.hero_image

  return (
    <section className="relative overflow-hidden bg-brand-950">
      {heroImage && (
        <img
          src={`${heroImage.imgix_url}?w=2400&h=1200&fit=crop&auto=format,compress`}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/90 to-brand-900/70" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
            {heading}
          </h1>
          <p className="mt-6 text-lg md:text-xl text-brand-100 leading-relaxed max-w-2xl">
            {subheading}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={ctaLink}
              className="bg-brand-500 hover:bg-brand-400 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg"
            >
              {ctaText}
            </Link>
            <Link
              href="/solutions"
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors backdrop-blur border border-white/20"
            >
              Explore Solutions
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}