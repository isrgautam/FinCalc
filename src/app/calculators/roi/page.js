import CalculatorLayout from '@/components/calculators/CalculatorLayout'
import ROIWidget from '@/components/calculators/ROIWidget'

export const metadata = {
  title: 'ROI Calculator — Return on Investment Calculator',
  description: 'Free ROI calculator to measure return on any investment. Calculate total ROI and annualized CAGR for stocks, real estate, or business investments.',
}

const faqs = [
  { q: 'What is ROI?', a: 'Return on Investment (ROI) measures the profitability of an investment relative to its cost. It is expressed as a percentage: ROI = (Net Profit ÷ Cost of Investment) × 100.' },
  { q: 'What is a good ROI?', a: 'A "good" ROI depends on the investment type and risk. Generally, >10% annually is considered good for equity investments. Fixed deposits at 6-7% are good for low-risk investors. Real estate typically yields 8-12% annually.' },
  { q: 'What is CAGR vs ROI?', a: 'ROI tells you the total return without considering time. CAGR (Compound Annual Growth Rate) adjusts for time, showing annualized return. CAGR is more useful for comparing investments held for different periods.' },
  { q: 'How is ROI used in business?', a: 'In business, ROI helps evaluate marketing campaigns, equipment purchases, and project profitability. A campaign that costs ₹1 lakh and generates ₹2 lakh revenue has a 100% ROI.' },
  { q: 'Can ROI be negative?', a: 'Yes, negative ROI means you lost money on the investment. If you invested ₹1,00,000 and got back ₹80,000, your ROI is -20%. This is a loss of 20% on your investment.' },
]

export default function ROIPage() {
  return (
    <CalculatorLayout
      title="ROI Calculator"
      description="Measure the performance of any investment instantly. Calculate total returns and annualized CAGR for better investment decisions."
      icon="🎯"
      category="Investment"
      currentId="roi"
      calculator={<ROIWidget />}
      formula={`ROI = (Final Value - Initial Investment)
       ─────────────────────────── × 100
            Initial Investment

CAGR = (Final/Initial)^(1/Years) - 1`}
      example={
        <div className="space-y-2 text-sm">
          <p><strong>Given:</strong> Invested ₹1,00,000 → Returns ₹1,50,000 over 3 years</p>
          <p>Net Profit = 1,50,000 - 1,00,000 = ₹50,000</p>
          <p>ROI = (50,000 ÷ 1,00,000) × 100 = <strong>50%</strong></p>
          <p>CAGR = (1.5)^(1/3) - 1 = <strong>14.47% per year</strong></p>
        </div>
      }
      faqs={faqs}
    />
  )
}
