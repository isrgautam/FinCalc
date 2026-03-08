import Link from 'next/link'
import CalculatorCard from '../components/ui/CalculatorCard'
import { calculators } from '../lib/calculators'

export const metadata = {
  title: 'FinCalc — Smart Financial Calculators',
  description: 'Free online EMI, SIP, FD, RD, GST, Compound Interest, Discount, and ROI calculators. Make smarter financial decisions instantly.',
}

const features = [
  { icon: '⚡', title: 'Instant Results', desc: 'Get accurate calculations in real time — no waiting, no loading screens.' },
  { icon: '📱', title: 'Mobile Friendly', desc: 'Perfectly optimized for all devices. Calculate on the go from your phone.' },
  { icon: '🔒', title: 'Privacy First', desc: 'All calculations happen in your browser. We never store your data.' },
  { icon: '🎯', title: '100% Accurate', desc: 'Industry-standard formulas with precise results you can trust.' },
  { icon: '🆓', title: 'Always Free', desc: 'No sign-up, no hidden fees. Every calculator is completely free forever.' },
  { icon: '📊', title: 'Visual Breakdown', desc: 'See your results broken down visually for better understanding.' },
]

const stats = [
  { value: '8+', label: 'Calculators' },
  { value: '100K+', label: 'Calculations' },
  { value: '99.9%', label: 'Accuracy' },
  { value: '0', label: 'Sign-ups needed' },
]

export default function HomePage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-gray-900 text-white">
        {/* Background patterns */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-brand-400 blur-3xl" />
          <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-teal-400 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-cyan-500 blur-3xl" />
        </div>
        
        {/* Grid overlay */}
        <div className="absolute inset-0" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%2314b8a6' stroke-opacity='0.07' stroke-width='1'%3E%3Cpath d='M0 0h40v40H0z'/%3E%3C/g%3E%3C/svg%3E\")"}} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-brand-800/60 border border-brand-600/40 text-brand-300 text-xs font-semibold px-4 py-2 rounded-full mb-8 animate-fade-in">
              <span className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-pulse-slow" />
              Free forever · No sign-up required
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-up">
              Smart
              <span className="block bg-gradient-to-r from-brand-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
                Financial Calculators
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-10 animate-fade-up animation-delay-100 max-w-2xl mx-auto">
              Make confident financial decisions with our suite of free, accurate calculators — from EMI and SIP to GST and compound interest.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up animation-delay-200">
              <Link href="/calculators" className="btn-primary text-base py-3.5 px-8 shadow-xl shadow-brand-900/50">
                Explore Calculators
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </Link>
              <Link href="/calculators/emi" className="btn-secondary text-base py-3.5 px-8 bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white">
                EMI Calculator
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-20 max-w-2xl mx-auto animate-fade-up animation-delay-400">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="font-display text-3xl font-bold text-white mb-1">{s.value}</div>
                <div className="text-xs text-brand-300/80 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0,32L80,26.7C160,21,320,11,480,10.7C640,11,800,21,960,26.7C1120,32,1280,32,1360,32L1440,32L1440,60L1360,60C1280,60,1120,60,960,60C800,60,640,60,480,60C320,60,160,60,80,60L0,60Z" fill="#f8fffe"/>
          </svg>
        </div>
      </section>

      {/* Calculator Grid */}
      <section className="py-20 bg-gradient-to-b from-[#f8fffe] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="section-label">Tools</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              All Financial Calculators
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Eight powerful calculators to help you plan loans, investments, taxes, and more.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {calculators.map((calc, i) => (
              <CalculatorCard key={calc.id} calc={calc} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Ad banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="ad-placeholder h-24 mb-4">Advertisement — 728×90</div>
      </div>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label">Why FinCalc</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-5">
                Built for clarity, not complexity
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                We believe everyone deserves access to accurate financial tools without the hassle of sign-ups, ads, or confusing interfaces.
              </p>
              <Link href="/calculators" className="btn-primary">
                Start Calculating
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((f, i) => (
                <div key={i} className="flex gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-brand-50 border border-gray-100 hover:border-brand-100 transition-all duration-200 group">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-xl shadow-sm flex-shrink-0 group-hover:scale-110 transition-transform">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-gray-900 text-sm mb-1">{f.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Popular calculators callout */}
      <section className="py-20 bg-gradient-to-br from-brand-900 to-brand-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-white mb-3">Most Popular Calculators</h2>
            <p className="text-brand-300 text-lg">Used by thousands every day</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {calculators.map(calc => (
              <Link
                key={calc.id}
                href={calc.href}
                className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium rounded-full transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>{calc.icon}</span>
                {calc.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-br from-brand-50 to-teal-50 rounded-3xl border border-brand-100 p-12">
            <span className="text-4xl mb-4 block">🚀</span>
            <h2 className="font-display text-3xl font-bold text-gray-900 mb-4">
              Ready to make smarter financial decisions?
            </h2>
            <p className="text-gray-500 text-lg mb-8">
              Start using our free calculators today — no registration required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/calculators" className="btn-primary text-base py-3.5 px-8">
                Get Started Free
              </Link>
              <Link href="/about" className="btn-secondary text-base py-3.5 px-8">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
