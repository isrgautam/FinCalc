import CalculatorLayout from '@/components/calculators/CalculatorLayout'
import RDWidget from '@/components/calculators/RDWidget'

export const metadata = {
  title: 'RD Calculator — Recurring Deposit Calculator',
  description: 'Free RD calculator to calculate maturity amount and interest on Recurring Deposits. Plan your monthly savings with accurate returns.',
}

const faqs = [
  { q: 'What is a Recurring Deposit (RD)?', a: 'An RD is a type of term deposit offered by banks where you deposit a fixed amount every month for a predetermined period. It earns a fixed rate of interest and is suitable for regular savers.' },
  { q: 'What is the minimum deposit for RD?', a: 'Most banks allow RD starting from ₹100 per month. There is no upper limit, but it must be a fixed amount throughout the tenure.' },
  { q: 'Can I change the RD amount?', a: 'No, the RD amount once fixed cannot be changed for the existing RD. You would need to open a new RD for a different amount.' },
  { q: 'Is RD interest taxable?', a: 'Yes, RD interest is taxable. TDS is deducted at 10% if the interest exceeds ₹40,000 per year (₹50,000 for senior citizens).' },
  { q: 'What happens if I miss an RD installment?', a: 'Missing an RD installment usually incurs a penalty (typically ₹1.5 to ₹2 per ₹100 per month). If installments are missed consistently, the bank may discontinue the RD.' },
]

export default function RDPage() {
  return (
    <CalculatorLayout
      title="RD Calculator"
      description="Calculate the maturity value of your Recurring Deposit. Perfect for planning your monthly savings goals."
      icon="💰"
      category="Investment"
      currentId="rd"
      calculator={<RDWidget />}
      formula={`M = R × [(1+i)^n – 1]
        ──────────────────────
          1 – (1+i)^(-1/3)

R = Monthly deposit
i = Quarterly interest rate (Annual ÷ 4 ÷ 100)
n = Number of quarters (Years × 4)`}
      example={
        <div className="space-y-2 text-sm">
          <p><strong>Given:</strong> Monthly = ₹5,000 | Rate = 6.5% | Duration = 3 years</p>
          <p><strong>i</strong> = 6.5 ÷ 4 ÷ 100 = 0.01625 | <strong>n</strong> = 12 quarters</p>
          <p>Total Deposited = ₹1,80,000</p>
          <p><strong>Maturity ≈ ₹1,97,700</strong></p>
          <p>Interest Earned = ₹17,700</p>
        </div>
      }
      faqs={faqs}
    />
  )
}
