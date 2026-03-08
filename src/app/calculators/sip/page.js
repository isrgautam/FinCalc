import CalculatorLayout from '@/components/calculators/CalculatorLayout'
import SIPWidget from '@/components/calculators/SIPWidget'

export const metadata = {
  title: 'SIP Calculator — Calculate Mutual Fund Returns',
  description: 'Free SIP calculator to estimate returns on your Systematic Investment Plan. Calculate future wealth from monthly investments in mutual funds.',
}

const faqs = [
  { q: 'What is SIP?', a: 'SIP (Systematic Investment Plan) is a method of investing a fixed amount regularly in mutual funds. It helps build wealth over time through the power of compounding and rupee cost averaging.' },
  { q: 'How often can I invest via SIP?', a: 'Most mutual funds offer monthly SIP, but some offer weekly, fortnightly, or quarterly options. Monthly SIP is the most popular option.' },
  { q: 'Is the SIP return guaranteed?', a: 'No, SIP returns in mutual funds are market-linked and not guaranteed. The expected return rate you enter is an estimate. Actual returns may vary based on market conditions.' },
  { q: 'What is the minimum SIP amount?', a: 'Most mutual funds allow SIP starting from ₹500 per month. Some allow as low as ₹100 per month.' },
  { q: 'What is rupee cost averaging?', a: 'Rupee cost averaging means you buy more units when prices are low and fewer when prices are high. Over time, this averages out your cost per unit, reducing the impact of market volatility.' },
]

export default function SIPPage() {
  return (
    <CalculatorLayout
      title="SIP Calculator"
      description="Plan your wealth creation journey. Calculate how your monthly SIP investment grows over time with compounding."
      icon="📈"
      category="Investment"
      currentId="sip"
      calculator={<SIPWidget />}
      formula={`FV = P × ((1+r)^n - 1)
              ─────────────── × (1+r)
                     r

P = Monthly investment amount
r = Monthly return rate (Annual ÷ 12 ÷ 100)
n = Total months (Years × 12)`}
      example={
        <div className="space-y-2 text-sm">
          <p><strong>Given:</strong> Monthly SIP = ₹10,000 | Return = 12% p.a. | Duration = 10 years</p>
          <p><strong>r</strong> = 12 ÷ 12 ÷ 100 = 0.01 | <strong>n</strong> = 120 months</p>
          <p><strong>Future Value</strong> = 10,000 × ((1.01)^120 - 1) / 0.01 × 1.01</p>
          <p><strong>≈ ₹23.23 Lakhs</strong></p>
          <p>Total Invested = ₹12 Lakhs | Total Returns = ₹11.23 Lakhs (93.6%)</p>
        </div>
      }
      faqs={faqs}
    />
  )
}
