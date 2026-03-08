import CalculatorLayout from '@/components/calculators/CalculatorLayout'
import FDWidget from '@/components/calculators/FDWidget'

export const metadata = {
  title: 'FD Calculator — Fixed Deposit Maturity Calculator',
  description: 'Calculate FD maturity amount and interest earned. Free fixed deposit calculator with support for different compounding frequencies.',
}

const faqs = [
  { q: 'What is a Fixed Deposit?', a: 'A Fixed Deposit (FD) is a financial instrument provided by banks that offers a higher rate of interest than a regular savings account until the given maturity date.' },
  { q: 'How is FD interest calculated?', a: 'FD interest is calculated using compound interest formula: A = P(1 + r/n)^(nt), where P is principal, r is annual rate, n is compounding frequency, and t is time in years.' },
  { q: 'What happens if I break my FD prematurely?', a: 'Breaking an FD before maturity usually incurs a penalty, typically 0.5% to 1% lower interest rate than the applicable rate. Some banks may also charge a fee.' },
  { q: 'Is FD interest taxable?', a: 'Yes, FD interest is fully taxable as per your income tax slab. If interest exceeds ₹40,000 (₹50,000 for seniors) in a year, the bank deducts TDS at 10%.' },
  { q: 'What is the difference between cumulative and non-cumulative FD?', a: 'In cumulative FD, interest compounds and is paid at maturity. In non-cumulative FD, interest is paid at regular intervals (monthly/quarterly) without compounding.' },
]

export default function FDPage() {
  return (
    <CalculatorLayout
      title="FD Calculator"
      description="Calculate the maturity amount and interest earned on your Fixed Deposit. Supports all compounding frequencies."
      icon="🏦"
      category="Investment"
      currentId="fd"
      calculator={<FDWidget />}
      formula={`A = P × (1 + r/n)^(n×t)

P = Principal amount
r = Annual interest rate (as decimal)
n = Compounding frequency per year
t = Time period in years`}
      example={
        <div className="space-y-2 text-sm">
          <p><strong>Given:</strong> Principal = ₹1,00,000 | Rate = 7% p.a. | Duration = 3 years | Quarterly compounding</p>
          <p><strong>A</strong> = 1,00,000 × (1 + 0.07/4)^(4×3)</p>
          <p><strong>A</strong> = 1,00,000 × (1.0175)^12</p>
          <p><strong>≈ ₹1,23,144</strong></p>
          <p>Interest Earned = ₹23,144</p>
        </div>
      }
      faqs={faqs}
    />
  )
}
