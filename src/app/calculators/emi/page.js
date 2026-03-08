import CalculatorLayout from '@/components/calculators/CalculatorLayout'
import EMIWidget from '@/components/calculators/EMIWidget'

export const metadata = {
  title: 'EMI Calculator — Calculate Monthly Loan Installments',
  description: 'Free EMI calculator to calculate monthly loan installments for home, car, or personal loans. Instant results with amortization breakdown.',
  keywords: 'EMI calculator, loan EMI calculator, home loan EMI, car loan EMI, personal loan EMI',
}

const faqs = [
  {
    q: 'What is EMI?',
    a: 'EMI stands for Equated Monthly Installment. It is a fixed payment amount made by a borrower to a lender each month on a given date. EMI is used to pay off both interest and principal each month.',
  },
  {
    q: 'How is EMI calculated?',
    a: 'EMI is calculated using the formula: EMI = P × r × (1+r)^n / ((1+r)^n - 1), where P is the principal loan amount, r is the monthly interest rate, and n is the number of monthly installments.',
  },
  {
    q: 'Does higher interest rate mean higher EMI?',
    a: 'Yes, a higher interest rate directly increases the EMI amount. For example, on a ₹10 lakh loan for 5 years, moving from 8% to 10% annual interest increases your EMI significantly.',
  },
  {
    q: 'Can I prepay my loan to reduce EMI?',
    a: 'Yes, most banks allow partial prepayment which either reduces your EMI or shortens the tenure. It is advisable to prepay whenever you have surplus funds as it reduces the total interest paid.',
  },
  {
    q: 'What is the difference between flat rate and reducing balance rate?',
    a: 'Flat rate interest is calculated on the original principal throughout the tenure. Reducing balance rate is calculated on the outstanding principal, which decreases with each EMI payment. Reducing balance rates are lower effectively.',
  },
]

export default function EMIPage() {
  return (
    <CalculatorLayout
      title="EMI Calculator"
      description="Calculate your monthly loan installments in seconds. Plan home loans, car loans, and personal loans with ease."
      icon="🏠"
      category="Loans"
      currentId="emi"
      calculator={<EMIWidget />}
      formula={`EMI = P × r × (1+r)^n
        ───────────────────
              (1+r)^n - 1

P = Principal loan amount
r = Monthly interest rate (Annual rate ÷ 12 ÷ 100)
n = Loan tenure in months`}
      example={
        <div className="space-y-2 text-sm">
          <p><strong>Given:</strong> Loan = ₹10,00,000 | Rate = 8.5% p.a. | Tenure = 20 years (240 months)</p>
          <p><strong>Monthly rate (r)</strong> = 8.5 ÷ 12 ÷ 100 = 0.00708</p>
          <p><strong>EMI</strong> = 10,00,000 × 0.00708 × (1.00708)^240 / ((1.00708)^240 - 1)</p>
          <p><strong>= ₹8,678/month</strong></p>
          <p>Total Payment = ₹20,82,720 | Total Interest = ₹10,82,720</p>
        </div>
      }
      faqs={faqs}
    />
  )
}
