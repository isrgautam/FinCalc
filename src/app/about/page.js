import Link from 'next/link'
import { calculators } from '@/lib/calculators'

export const metadata = {
  title: 'About FinCalc — Smart Financial Calculators',
  description: 'Learn about FinCalc — our mission to make financial planning accessible to everyone with free, accurate calculators.',
}

const values = [
  { icon: '🎯', title: 'Accuracy First', desc: 'Every calculation uses industry-standard financial formulas verified by experts.' },
  { icon: '🆓', title: 'Free Forever', desc: 'We believe financial tools should be accessible to everyone, not locked behind paywalls.' },
  { icon: '🔒', title: 'Privacy Respected', desc: 'Zero data collection. All calculations run locally in your browser.' },
  { icon: '⚡', title: 'Speed Matters', desc: 'Instant results — no loading, no waiting, no server round-trips.' },
]

const team = [
  { name: 'Arjun Mehta', role: 'Founder & Product', avatar: '👨‍💻' },
  { name: 'Priya Sharma', role: 'Financial Analyst', avatar: '👩‍💼' },
  { name: 'Rohan Gupta', role: 'Engineering', avatar: '👨‍🔧' },
]

export default function AboutPage() {
  return (
    <div className="pt-24 min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-950 to-brand-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-label text-brand-300">Our Story</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6">
            Making finance simple for everyone
          </h1>
          <p className="text-brand-200 text-xl leading-relaxed max-w-2xl mx-auto">
            FinCalc was built with a simple belief: everyone deserves access to accurate financial tools, not just those who can afford a financial advisor.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="section-label">Mission</p>
              <h2 className="font-display text-3xl font-bold text-gray-900 mb-4">Why we built FinCalc</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                In India, millions of people make financial decisions — taking loans, investing in SIPs, opening FDs — without fully understanding the numbers. We built FinCalc to change that.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our calculators are completely free, require no sign-up, and work instantly. Whether you are a first-time borrower or an experienced investor, FinCalc gives you the clarity to make confident decisions.
              </p>
              <Link href="/calculators" className="btn-primary">
                Try Our Calculators
              </Link>
            </div>
            <div className="bg-gradient-to-br from-brand-50 to-teal-50 rounded-3xl p-8 border border-brand-100">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '8', label: 'Free Calculators', icon: '🧮' },
                  { value: '100K+', label: 'Calculations Done', icon: '📊' },
                  { value: '0', label: 'Data Collected', icon: '🔒' },
                  { value: '∞', label: 'Free Forever', icon: '🆓' },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <div className="text-3xl mb-2">{s.icon}</div>
                    <div className="font-display text-2xl font-bold text-brand-700">{s.value}</div>
                    <div className="text-xs text-gray-500 font-medium">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="section-label">Our Values</p>
            <h2 className="font-display text-3xl font-bold text-gray-900">What drives us</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 text-center hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-display font-semibold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
            <h3 className="font-display font-semibold text-amber-800 mb-2 flex items-center gap-2">
              <span>⚠️</span> Important Disclaimer
            </h3>
            <p className="text-amber-700 text-sm leading-relaxed">
              All calculators on FinCalc are for informational and educational purposes only. Results are estimates based on the inputs provided and should not be considered as financial, investment, or legal advice. Please consult a qualified financial advisor before making any financial decisions.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-brand-900 to-brand-950 text-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold mb-4">Start calculating today</h2>
          <p className="text-brand-200 mb-8">No sign-up. No fees. Just accurate numbers.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/calculators" className="btn-primary">All Calculators</Link>
            <Link href="/contact" className="btn-secondary bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
