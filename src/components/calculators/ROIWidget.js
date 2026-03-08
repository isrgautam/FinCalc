'use client'
import { useState } from 'react'
import { calculateROI, formatCurrency, formatNumber } from '@/lib/calculators'

export default function ROIWidget() {
  const [initial, setInitial] = useState(100000)
  const [final, setFinal] = useState(150000)
  const [years, setYears] = useState(3)

  const result = calculateROI(initial, final, years)

  const isPositive = result && Number(result.netProfit) >= 0

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 space-y-5">
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Initial Investment</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">₹</span>
            <input className="input-field pl-8 text-base" type="number" value={initial} onChange={e => setInitial(Number(e.target.value))} placeholder="Enter investment" />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Final Value / Returns</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">₹</span>
            <input className="input-field pl-8 text-base" type="number" value={final} onChange={e => setFinal(Number(e.target.value))} placeholder="Enter final value" />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Investment Duration (optional)</label>
          <div className="relative">
            <input className="input-field pr-12 text-base" type="number" value={years} onChange={e => setYears(Number(e.target.value))} placeholder="Enter years" />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">years</span>
          </div>
        </div>
      </div>

      {result && (
        <div className={`p-6 bg-gradient-to-br ${isPositive ? 'from-indigo-600 to-blue-700' : 'from-red-500 to-rose-600'}`}>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center bg-white/10 rounded-xl p-4">
              <p className="text-white/70 text-xs mb-1">Net Profit/Loss</p>
              <p className={`font-display text-xl font-bold ${isPositive ? 'text-green-300' : 'text-red-300'}`}>
                {isPositive ? '+' : ''}{formatCurrency(result.netProfit)}
              </p>
            </div>
            <div className="text-center bg-white/20 rounded-xl p-4 ring-2 ring-white/30">
              <p className="text-white/70 text-xs mb-1">Total ROI</p>
              <p className={`font-display text-2xl font-bold ${isPositive ? 'text-green-300' : 'text-red-300'}`}>
                {isPositive ? '+' : ''}{result.roi}%
              </p>
            </div>
          </div>
          {result.annualizedROI && (
            <div className="bg-white/10 rounded-xl p-4 text-center">
              <p className="text-white/70 text-xs mb-1">Annualized ROI (CAGR)</p>
              <p className="font-display text-xl font-bold text-white">{result.annualizedROI}% per year</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
