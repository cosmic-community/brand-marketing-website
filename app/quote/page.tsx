import QuoteForm from '@/components/QuoteForm'

export const metadata = {
  title: 'Request a Quote | Liquid Ingenuity',
  description: 'Get a custom quote for dewatering solutions and equipment rental.',
}

export default function QuotePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">Request a Quote</h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Tell us about your project and our team will prepare a custom quote for
          equipment rental and dewatering solutions.
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 md:p-10">
        <QuoteForm />
      </div>
    </div>
  )
}