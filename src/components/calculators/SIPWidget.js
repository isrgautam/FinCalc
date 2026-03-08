'use client'
import { useState } from 'react'
import { calculateSIP, formatCurrency } from '@/lib/calculators'
import InputSlider from '@/components/ui/InputSlider'
import { ResultItem } from '@/components/ui/ResultCard'

export default function SIPWidget() {
  const [monthly, setMonthly] = useState(10000)
  const [rate, setRate] = useState(12)
  const [years, setYears] = useState(10)

  const result = calculateSIP(monthly, rate, years)

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 space-y-6">
        <InputSlider label="Monthly Investment" value={monthly} onChange={setMonthly} min={500} max={500000} step={500} prefix="₹" formatValue={v => v >= 100000 ? (v/100000).toFixed(1)+'L' : (v/1000).toFixed(0)+'K'} />
        <InputSlider label="Expected Annual Return" value={rate} onChange={setRate} min={1} max={30} step={0.5} suffix="%" formatValue={v => v.toFixed(1)} />
        <InputSlider label="Time Period" value={years} onChange={setYears} min={1} max={40} step={1} suffix=" yr" />

        <div className="grid grid-cols-3 gap-3 pt-2 border-t border-gray-100">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Monthly (₹)</label>
            <input className="input-field text-sm py-2" type="number" value={monthly} onChange={e => setMonthly(Number(e.target.value))} />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Return (%)</label>
            <input className="input-field text-sm py-2" type="number" value={rate} step="0.5" onChange={e => setRate(Number(e.target.value))} />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Years</label>
            <input className="input-field text-sm py-2" type="number" value={years} onChange={e => setYears(Number(e.target.value))} />
          </div>
        </div>
      </div>

      {result && (
        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-6">
          <p className="text-emerald-200 text-xs font-medium mb-1">Estimated Returns</p>
          <p className="font-display text-4xl font-bold text-white mb-6">{formatCurrency(result.futureValue)}</p>
          <div className="space-y-2">
            <ResultItem label="Total Invested" value={formatCurrency(result.totalInvested)} />
            <ResultItem label="Total Returns" value={formatCurrency(result.totalGains)} />
            <ResultItem label="Return on Investment" value={`${result.returnsPercent}%`} />
          </div>
          {/* Progress bar */}
          <div className="mt-4 bg-emerald-800/40 rounded-full h-2.5 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-300 to-teal-300 rounded-full transition-all duration-500"
              style={{ width: `${Math.min((Number(result.totalInvested) / Number(result.futureValue)) * 100, 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-emerald-200/70 mt-1">
            <span>Invested {((Number(result.totalInvested)/Number(result.futureValue))*100).toFixed(0)}%</span>
            <span>Returns {((Number(result.totalGains)/Number(result.futureValue))*100).toFixed(0)}%</span>
          </div>
        </div>
      )}
    </div>
  )
}
