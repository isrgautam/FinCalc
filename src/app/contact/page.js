'use client'
import { useState } from 'react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000)) // simulate
    setLoading(false)
    setSubmitted(true)
  }

  const faqs = [
    { q: 'Is FinCalc really free?', a: 'Yes, all calculators are completely free with no sign-up required.' },
    { q: 'How accurate are the calculations?', a: 'We use standard financial formulas. Results are estimates for informational purposes.' },
    { q: 'Can I suggest a new calculator?', a: 'Absolutely! Use the contact form and tell us what you need.' },
    { q: 'Do you store my data?', a: 'No. All calculations happen in your browser. We never see or store your data.' },
  ]

  return (
    <div className="pt-24 min-h-screen bg-gradient-to-b from-brand-50/40 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <p className="section-label">Get in Touch</p>
          <h1 className="font-display text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-gray-500 text-lg">Questions, feedback, or calculator suggestions? We'd love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            {[
              { icon: '📧', title: 'Email', value: 'hello@fincalc.app', sub: 'We reply within 24 hours' },
              { icon: '🐦', title: 'Twitter', value: '@fincalc_app', sub: 'Follow for updates' },
              { icon: '📍', title: 'Location', value: 'Mumbai, India', sub: 'Serving users worldwide' },
            ].map((info, i) => (
              <div key={i} className="flex gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
                <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">{info.icon}</div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{info.title}</p>
                  <p className="text-brand-600 font-medium text-sm">{info.value}</p>
                  <p className="text-gray-400 text-xs">{info.sub}</p>
                </div>
              </div>
            ))}

            {/* Quick FAQs */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-display font-semibold text-gray-900 mb-4">Quick Answers</h3>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                    <p className="text-xs font-semibold text-gray-800 mb-1">{faq.q}</p>
                    <p className="text-xs text-gray-500">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-white rounded-2xl border border-brand-100 p-12 text-center shadow-sm">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500">Thanks for reaching out. We'll get back to you within 24 hours.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }} className="btn-primary mt-6">
                  Send Another
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
                <h2 className="font-display text-xl font-bold text-gray-900 mb-6">Send us a message</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Full Name *</label>
                      <input
                        className="input-field"
                        type="text"
                        required
                        placeholder="Your name"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email *</label>
                      <input
                        className="input-field"
                        type="email"
                        required
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">Subject *</label>
                    <select
                      className="input-field"
                      required
                      value={form.subject}
                      onChange={e => setForm({ ...form, subject: e.target.value })}
                    >
                      <option value="">Select a topic</option>
                      <option>Calculator Feedback</option>
                      <option>Feature Request</option>
                      <option>Bug Report</option>
                      <option>Partnership</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">Message *</label>
                    <textarea
                      className="input-field resize-none"
                      rows={5}
                      required
                      placeholder="Tell us how we can help..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5 disabled:opacity-60">
                    {loading ? (
                      <>
                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
