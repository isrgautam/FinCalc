import CalculatorLayout from '@/components/calculators/CalculatorLayout'
import DiscountWidget from '@/components/calculators/DiscountWidget'

export const metadata = {
  title: 'Discount Calculator — Calculate Sale Prices Instantly',
  description: 'Free discount calculator. Calculate discount amounts, final prices, and savings on any purchase. Perfect for shopping deals and offers.',
}

const faqs = [
  { q: 'How do I calculate a percentage discount?', a: 'Discount Amount = Original Price × (Discount % ÷ 100). Final Price = Original Price - Discount Amount. For example, 20% off ₹5,000 = ₹1,000 discount, final price ₹4,000.' },
  { q: 'How to find the original price after discount?', a: 'Original Price = Discounted Price ÷ (1 - Discount%/100). If you paid ₹4,000 after 20% off, original = ₹4,000 ÷ 0.80 = ₹5,000.' },
  { q: 'What is the difference between discount and cashback?', a: 'Discount is a direct reduction in price at the time of purchase. Cashback is returned to you after purchase, often as store credit or bank credit. Both reduce the effective price.' },
  { q: 'How to compare two different discounts?', a: 'Calculate the final price for each discount and compare. Sometimes "buy 1 get 1 free" (50% off) is better than a 40% off sale, depending on whether you need both items.' },
  { q: 'What is successive discount?', a: 'Successive discount means two or more discounts applied one after another. A 20% discount followed by 10% discount is NOT 30%. The effective discount is: 100 - (80% × 90%) = 28%.' },
]

export default function DiscountPage() {
  return (
    <CalculatorLayout
      title="Discount Calculator"
      description="Never overpay again. Calculate exact savings on any sale, offer, or promotion in seconds."
      icon="🏷️"
      category="Shopping"
      currentId="discount"
      calculator={<DiscountWidget />}
      formula={`Discount Amount = Price × (D% ÷ 100)
Final Price = Price - Discount Amount
Savings = Discount Amount

Or:
Final Price = Price × (1 - D%/100)`}
      example={
        <div className="space-y-2 text-sm">
          <p><strong>Given:</strong> Price = ₹5,000 | Discount = 30%</p>
          <p>Discount Amount = 5,000 × 0.30 = ₹1,500</p>
          <p>Final Price = 5,000 - 1,500 = <strong>₹3,500</strong></p>
          <p>You Save: ₹1,500</p>
        </div>
      }
      faqs={faqs}
    />
  )
}
