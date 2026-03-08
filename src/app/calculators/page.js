import CalculatorCard from '@/components/ui/CalculatorCard'
import { calculators } from '@/lib/calculators'

export const metadata = {
  title: 'All Financial Calculators',
  description: 'Browse all free financial calculators — EMI, SIP, FD, RD, GST, Compound Interest, Discount, and ROI.',
}

const categories = ['All', 'Loans', 'Investment', 'Tax', 'Shopping']

export default function CalculatorsPage() {
  const byCategory = (cat) => cat === 'All' ? calculators : calculators.filter(c => c.category === cat)

  return (
    <div className="pt-24 min-h-screen bg-gradient-to-b from-brand-50/40 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="section-label">Free Tools</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Financial Calculators</h1>
          <p className="text-gray-500 text-xl max-w-2xl mx-auto">
            Eight accurate, free calculators to help you plan, invest, and save smarter.
          </p>
        </div>

        {/* Ad banner */}
        <div className="ad-placeholder h-24 mb-12">Advertisement — 728×90</div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {calculators.map((calc, i) => (
            <CalculatorCard key={calc.id} calc={calc} index={i} />
          ))}
        </div>

        {/* Info section */}
        <div className="mt-20 bg-white rounded-3xl border border-gray-100 p-10 shadow-sm">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">About Our Calculators</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            FinCalc offers a comprehensive suite of financial calculators designed to help individuals and businesses make informed decisions. All calculators use industry-standard formulas and are updated regularly.
          </p>
          <p className="text-gray-600 leading-relaxed">
            <strong className="text-gray-800">Disclaimer:</strong> These calculators are for informational purposes only. Results are estimates and should not be considered as financial advice. Please consult a qualified financial advisor for personalized guidance.
          </p>
        </div>
      </div>
    </div>
  )
}
