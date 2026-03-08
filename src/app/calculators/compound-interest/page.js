import CalculatorLayout from '@/components/calculators/CalculatorLayout'
import CompoundInterestWidget from '@/components/calculators/CompoundInterestWidget'

export const metadata = {
  title: 'Compound Interest Calculator — Calculate Compound Growth',
  description: 'Free compound interest calculator. See how your investment grows with the power of compounding. Supports annual, quarterly, and monthly compounding.',
}

const faqs = [
  { q: 'What is compound interest?', a: 'Compound interest is interest calculated on both the principal and the accumulated interest from previous periods. Unlike simple interest which is calculated only on the principal, compound interest grows exponentially.' },
  { q: 'What is the difference between compound and simple interest?', a: 'Simple interest is calculated only on the principal. Compound interest is calculated on principal + previous interest. On ₹1 lakh at 10% for 5 years: Simple = ₹50,000, Compound (annually) ≈ ₹61,051.' },
  { q: 'How does compounding frequency affect returns?', a: 'Higher compounding frequency leads to slightly higher returns. Monthly compounding gives more interest than quarterly, which gives more than annual. The difference is small but significant over long periods.' },
  { q: 'What is the Rule of 72?', a: 'The Rule of 72 is a quick way to estimate how long it takes to double your money. Simply divide 72 by the annual interest rate. At 8%, money doubles in approximately 72 ÷ 8 = 9 years.' },
  { q: 'Does compounding work for loans too?', a: 'Yes, compounding works against you when you are a borrower. Credit card debt, for example, compounds monthly. This is why paying off high-interest debt quickly is important.' },
]

export default function CompoundInterestPage() {
  return (
    <CalculatorLayout
      title="Compound Interest Calculator"
      description="Discover the power of compounding. See exactly how your money multiplies over time with different rates and frequencies."
      icon="⚡"
      category="Investment"
      currentId="compound-interest"
      calculator={<CompoundInterestWidget />}
      formula={`A = P × (1 + r/n)^(n×t)

P = Principal amount
r = Annual interest rate (decimal)
n = Compounding frequency per year
t = Time in years

CI = A - P (Compound Interest)`}
      example={
        <div className="space-y-2 text-sm">
          <p><strong>Given:</strong> P = ₹1,00,000 | Rate = 10% | Time = 5 yr | Quarterly</p>
          <p><strong>A</strong> = 1,00,000 × (1 + 0.10/4)^(4×5)</p>
          <p><strong>A</strong> = 1,00,000 × (1.025)^20</p>
          <p><strong>≈ ₹1,63,862</strong></p>
          <p>CI = ₹63,862 (vs Simple Interest: ₹50,000)</p>
        </div>
      }
      faqs={faqs}
    />
  )
}
