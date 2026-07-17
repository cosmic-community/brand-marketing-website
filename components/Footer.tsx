import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">💧</span>
              <span className="text-xl font-extrabold text-white">Liquid Ingenuity</span>
            </div>
            <p className="text-sm max-w-md leading-relaxed">
              Industry-leading dewatering solutions and premium equipment rental.
              Powering water management projects with proven results.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/solutions" className="hover:text-white transition-colors">Solutions</Link></li>
              <li><Link href="/case-studies" className="hover:text-white transition-colors">Case Studies</Link></li>
              <li><Link href="/equipment" className="hover:text-white transition-colors">Equipment</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Get Started</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/quote" className="hover:text-white transition-colors">Request a Quote</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-900 mt-10 pt-6 text-sm text-gray-400">
          © {new Date().getFullYear()} Liquid Ingenuity. All rights reserved.
        </div>
      </div>
    </footer>
  )
}