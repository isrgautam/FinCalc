'use client'
import { useState } from 'react'
import { calculateGST, formatCurrency } from '@/lib/calculators'

export default function GSTWidget() {
  const [amount, setAmount] = useState(10000)
  const [gstRate, setGstRate] = useState(18)
  const [type, setType] = useState('add')

  const result = calculateGST(amount, gstRate, type)

  const gstRates = [5, 12, 18, 28]

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 space-y-6">
        {/* Type toggle */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-3 block">Calculation Type</label>
          <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setType('add')}
              className={`py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${type === 'add' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Add GST
            </button>
            <button
              onClick={() => setType('remove')}
              className={`py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${type === 'remove' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Remove GST
            </button>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            {type === 'add' ? 'Original Amount (excl. GST)' : 'Amount (incl. GST)'}
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">₹</span>
            <input
              className="input-field pl-8 text-lg font-semibold"
              type="number"
              value={amount}
              onChange={e => setAmount(Number(e.target.value))}
              placeholder="Enter amount"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-3 block">GST Rate</label>
          <div className="grid grid-cols-4 gap-2 mb-3">
            {gstRates.map(r => (
              <button
                key={r}
                onClick={() => setGstRate(r)}
                className={`py-2.5 rounded-xl text-sm font-bold border transition-all ${
                  gstRate === r
                    ? 'bg-orange-500 text-white border-orange-500 shadow-sm'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-orange-300 hover:text-orange-600'
                }`}
              >
                {r}%
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">Custom:</span>
            <input
              className="input-field flex-1 py-2 text-sm"
              type="number"
              value={gstRate}
              onChange={e => setGstRate(Number(e.target.value))}
              placeholder="Enter rate"
            />
            <span className="text-sm text-gray-500">%</span>
          </div>
        </div>
      </div>

      {result && (
        <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="text-center bg-white/10 rounded-xl p-4">
              <p className="text-orange-100 text-xs font-medium mb-1">Original Amount</p>
              <p className="font-display text-xl font-bold text-white">{formatCurrency(result.originalAmount)}</p>
            </div>
            <div className="text-center bg-white/20 rounded-xl p-4 ring-2 ring-white/30">
              <p className="text-orange-100 text-xs font-medium mb-1">GST ({gstRate}%)</p>
              <p className="font-display text-xl font-bold text-white">{formatCurrency(result.gstAmount)}</p>
              <p className="text-orange-200 text-xs mt-1">CGST: {formatCurrency(result.cgst)} + SGST: {formatCurrency(result.sgst)}</p>
            </div>
            <div className="text-center bg-white/10 rounded-xl p-4">
              <p className="text-orange-100 text-xs font-medium mb-1">Total Amount</p>
              <p className="font-display text-xl font-bold text-white">{formatCurrency(result.totalAmount)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
