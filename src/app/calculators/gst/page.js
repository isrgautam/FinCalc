import CalculatorLayout from '@/components/calculators/CalculatorLayout'
import GSTWidget from '@/components/calculators/GSTWidget'

export const metadata = {
  title: 'GST Calculator — Add or Remove GST Instantly',
  description: 'Free GST calculator to add or remove Goods and Services Tax. Supports all GST slabs: 5%, 12%, 18%, 28%. Calculate CGST and SGST separately.',
}

const faqs = [
  { q: 'What are the GST slabs in India?', a: 'India has four main GST slabs: 5% (essential goods), 12% (standard goods), 18% (most services and goods), and 28% (luxury and sin goods). Some items like food grains are exempt (0%).' },
  { q: 'What is CGST and SGST?', a: 'For intra-state transactions, GST is split equally between CGST (Central GST) and SGST (State GST). For inter-state transactions, IGST is applied at the full rate.' },
  { q: 'How to add GST to a price?', a: 'To add GST: Final Price = Original Price × (1 + GST Rate/100). For example, ₹1000 with 18% GST = ₹1000 × 1.18 = ₹1,180.' },
  { q: 'How to remove GST from a price?', a: 'To remove GST from an inclusive price: Original Price = Total Price ÷ (1 + GST Rate/100). For example, ₹1,180 inclusive of 18% GST = ₹1,180 ÷ 1.18 = ₹1,000.' },
  { q: 'What is the GST on services?', a: 'Most services are taxed at 18% GST. However, certain services like financial services, insurance, and some educational services have different rates or exemptions.' },
]

export default function GSTPage() {
  return (
    <CalculatorLayout
      title="GST Calculator"
      description="Instantly add or remove GST from any amount. Calculate CGST, SGST, and IGST for all tax slabs."
      icon="🧾"
      category="Tax"
      currentId="gst"
      calculator={<GSTWidget />}
      formula={`Add GST:
Total = Amount × (1 + GST%/100)

Remove GST:
Original = Total ÷ (1 + GST%/100)

GST Amount = Total - Original
CGST = SGST = GST Amount ÷ 2`}
      example={
        <div className="space-y-2 text-sm">
          <p><strong>Adding 18% GST to ₹10,000:</strong></p>
          <p>GST = 10,000 × 0.18 = ₹1,800</p>
          <p>Total = ₹11,800</p>
          <p>CGST = SGST = ₹900 each</p>
          <hr className="my-2 border-gray-200" />
          <p><strong>Removing 18% GST from ₹11,800:</strong></p>
          <p>Original = 11,800 ÷ 1.18 = ₹10,000</p>
          <p>GST = ₹1,800</p>
        </div>
      }
      faqs={faqs}
    />
  )
}
