'use client'
import { useState } from 'react'
import { calculateDiscount, formatCurrency } from '@/lib/calculators'

export default function DiscountWidget() {
  const [price, setPrice] = useState(5000)
  const [discount, setDiscount] = useState(20)

  const result = calculateDiscount(price, discount)

  const quickDiscounts = [5, 10, 15, 20, 25, 30, 40, 50]

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 space-y-6">
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Original Price</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">₹</span>
            <input
              className="input-field pl-8 text-lg font-semibold"
              type="number"
              value={price}
              onChange={e => setPrice(Number(e.target.value))}
              placeholder="Enter price"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-3 block">Discount Percentage</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {quickDiscounts.map(d => (
              <button
                key={d}
                onClick={() => setDiscount(d)}
                className={`py-1.5 px-3 rounded-lg text-xs font-bold border transition-all ${
                  discount === d
                    ? 'bg-pink-500 text-white border-pink-500'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-pink-300 hover:text-pink-600'
                }`}
              >
                {d}%
              </button>
            ))}
          </div>
          <div className="relative">
            <input
              className="input-field pr-8 text-lg font-semibold"
              type="number"
              value={discount}
              onChange={e => setDiscount(Number(e.target.value))}
              placeholder="Enter %"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">%</span>
          </div>
        </div>
      </div>

      {result && (
        <div className="bg-gradient-to-br from-pink-500 to-rose-600 p-6">
          <div className="grid grid-cols-3 gap-4 text-center mb-4">
            <div className="bg-white/10 rounded-xl p-4">
              <p className="text-pink-100 text-xs mb-1">Original</p>
              <p className="font-display text-lg font-bold text-white line-through opacity-80">{formatCurrency(result.originalPrice)}</p>
            </div>
            <div className="bg-white/20 rounded-xl p-4 ring-2 ring-white/30">
              <p className="text-pink-100 text-xs mb-1">You Save</p>
              <p className="font-display text-lg font-bold text-yellow-300">{formatCurrency(result.savings)}</p>
            </div>
            <div className="bg-white/10 rounded-xl p-4">
              <p className="text-pink-100 text-xs mb-1">Final Price</p>
              <p className="font-display text-lg font-bold text-white">{formatCurrency(result.finalPrice)}</p>
            </div>
          </div>
          <div className="text-center">
            <span className="inline-block bg-yellow-400 text-yellow-900 font-bold text-lg px-6 py-2 rounded-full">
              🎉 {discount}% OFF
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
