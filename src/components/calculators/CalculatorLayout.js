import Link from 'next/link'
import FAQ from '@/components/ui/FAQ'
import CalculatorCard from '@/components/ui/CalculatorCard'
import { calculators } from '@/lib/calculators'

export default function CalculatorLayout({
  title,
  description,
  icon,
  category,
  calculator,
  formula,
  example,
  faqs,
  currentId,
}) {
  const related = calculators.filter(c => c.id !== currentId).slice(0, 3)

  return (
    <div className="pt-16 bg-gradient-to-b from-brand-50/40 to-white min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-brand-600 transition-colors">Home</Link>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          <Link href="/calculators" className="hover:text-brand-600 transition-colors">Calculators</Link>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          <span className="text-gray-800 font-medium">{title}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Header */}
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-brand-100 mb-4">
            {icon} {category}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-3">{title}</h1>
          <p className="text-gray-600 text-lg leading-relaxed">{description}</p>
        </div>

        {/* Top ad */}
        <div className="ad-placeholder h-24 mb-8">Advertisement — 728×90</div>

        {/* Main layout: calculator + sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">{calculator}</div>

          <div className="space-y-6">
            {/* Formula */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-display font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <span className="text-lg">📐</span> Formula
              </h3>
              <div className="bg-gray-50 rounded-xl p-4 font-mono text-sm text-gray-700 leading-relaxed whitespace-pre-wrap border border-gray-100">
                {formula}
              </div>
            </div>

            {/* Example */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-display font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <span className="text-lg">💡</span> Example
              </h3>
              <div className="text-sm text-gray-600 leading-relaxed space-y-2">{example}</div>
            </div>

            {/* Side ad */}
            <div className="ad-placeholder h-60">Advertisement — 300×250</div>
          </div>
        </div>

        {/* FAQ */}
        {faqs && (
          <div className="mb-16">
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
            <FAQ items={faqs} />
          </div>
        )}

        {/* Related calculators */}
        <div>
          <h2 className="font-display text-xl font-bold text-gray-900 mb-5">Related Calculators</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {related.map((calc, i) => <CalculatorCard key={calc.id} calc={calc} index={i} />)}
          </div>
        </div>
      </div>
    </div>
  )
}
