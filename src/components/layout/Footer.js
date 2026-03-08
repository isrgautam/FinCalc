import Link from 'next/link'
import { calculators } from '../../lib/calculators'

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="font-display font-bold text-lg text-white">Fin<span className="text-brand-400">Calc</span></span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-500 mb-5">
              Free, fast, and accurate financial calculators for smarter money decisions.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" aria-label="Twitter" className="w-8 h-8 bg-gray-800 hover:bg-brand-700 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 text-gray-400 hover:text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="w-8 h-8 bg-gray-800 hover:bg-brand-700 rounded-lg flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            </div>
          </div>

          {/* Calculators */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 font-display">Calculators</h3>
            <ul className="space-y-2.5">
              {calculators.slice(0, 4).map(calc => (
                <li key={calc.id}>
                  <Link href={calc.href} className="text-sm text-gray-500 hover:text-brand-400 transition-colors flex items-center gap-2">
                    <span>{calc.icon}</span>{calc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm mb-4 font-display">More Tools</h3>
            <ul className="space-y-2.5">
              {calculators.slice(4).map(calc => (
                <li key={calc.id}>
                  <Link href={calc.href} className="text-sm text-gray-500 hover:text-brand-400 transition-colors flex items-center gap-2">
                    <span>{calc.icon}</span>{calc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 font-display">Company</h3>
            <ul className="space-y-2.5">
              <li><Link href="/about" className="text-sm text-gray-500 hover:text-brand-400 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-sm text-gray-500 hover:text-brand-400 transition-colors">Contact</Link></li>
              <li><Link href="/calculators" className="text-sm text-gray-500 hover:text-brand-400 transition-colors">All Calculators</Link></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-brand-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-brand-400 transition-colors">Terms of Use</a></li>
            </ul>
          </div>
        </div>

        {/* Ad placeholder */}
        <div className="ad-placeholder h-20 mb-10 bg-gray-900 border-gray-800 text-gray-600">
          Advertisement — 728×90
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">© 2025 FinCalc. All rights reserved. For informational purposes only.</p>
          <p className="text-xs text-gray-700">Made with ❤️ for smarter financial decisions</p>
        </div>
      </div>
    </footer>
  )
}
