import Link from 'next/link'

export default function CalculatorCard({ calc, index = 0 }) {
  return (
    <Link
      href={calc.href}
      className={`group relative block p-6 bg-white rounded-2xl border ${calc.border} hover:border-brand-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Gradient accent */}
      <div className={`absolute top-0 right-0 w-24 h-24 rounded-full bg-gradient-to-br ${calc.color} opacity-10 translate-x-8 -translate-y-8 group-hover:opacity-20 transition-opacity duration-300`} />

      <div className="relative">
        <div className={`w-12 h-12 ${calc.bg} rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-200`}>
          {calc.icon}
        </div>

        <span className={`inline-block text-xs font-semibold uppercase tracking-wider ${calc.accent} mb-2`}>
          {calc.category}
        </span>

        <h3 className="font-display font-semibold text-gray-900 text-base mb-2 group-hover:text-brand-700 transition-colors">
          {calc.title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed">{calc.description}</p>

        <div className={`mt-4 flex items-center gap-1 text-sm font-semibold ${calc.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-200`}>
          Calculate now
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  )
}
