'use client'
import { useState } from 'react'
import { calculateEMI, formatCurrency, formatNumber } from '@/lib/calculators'
import InputSlider from '@/components/ui/InputSlider'
import { ResultCard, ResultItem, DonutChart } from '@/components/ui/ResultCard'

export default function EMICalculatorWidget() {
  const [principal, setPrincipal] = useState(1000000)
  const [rate, setRate] = useState(8.5)
  const [tenure, setTenure] = useState(240) // months

  const result = calculateEMI(principal, rate, tenure)

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 space-y-6">
        <InputSlider
          label="Loan Amount"
          value={principal}
          onChange={setPrincipal}
          min={100000}
          max={10000000}
          step={50000}
          prefix="₹"
          formatValue={(v) => (v / 100000).toFixed(1) + 'L'}
        />
        <InputSlider
          label="Interest Rate (per annum)"
          value={rate}
          onChange={setRate}
          min={1}
          max={30}
          step={0.1}
          suffix="%"
          formatValue={(v) => v.toFixed(1)}
        />
        <InputSlider
          label="Loan Tenure"
          value={tenure}
          onChange={(v) => setTenure(v)}
          min={12}
          max={360}
          step={12}
          suffix=" mo"
          formatValue={(v) => `${v / 12}yr`}
        />

        {/* Manual inputs */}
        <div className="grid grid-cols-3 gap-3 pt-2 border-t border-gray-100">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Amount (₹)</label>
            <input className="input-field text-sm py-2" type="number" value={principal} onChange={e => setPrincipal(Number(e.target.value))} />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Rate (%)</label>
            <input className="input-field text-sm py-2" type="number" value={rate} step="0.1" onChange={e => setRate(Number(e.target.value))} />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Tenure (months)</label>
            <input className="input-field text-sm py-2" type="number" value={tenure} onChange={e => setTenure(Number(e.target.value))} />
          </div>
        </div>
      </div>

      {result && (
        <div className="bg-gradient-to-br from-brand-600 to-brand-800 p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div className="sm:col-span-2">
              <p className="text-brand-200 text-xs font-medium mb-1">Monthly EMI</p>
              <p className="font-display text-4xl font-bold text-white">{formatCurrency(result.emi)}</p>
              <div className="mt-4 space-y-2">
                <ResultItem label="Principal Amount" value={formatCurrency(result.principal)} />
                <ResultItem label="Total Interest" value={formatCurrency(result.totalInterest)} />
                <ResultItem label="Total Payment" value={formatCurrency(result.totalAmount)} highlight large />
              </div>
            </div>
            <div className="flex flex-col items-center justify-center">
              <DonutChart principalPercent={Number(result.principalPercent)} interestPercent={Number(result.interestPercent)} />
              <div className="flex gap-4 mt-2 text-xs text-white/80">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-brand-300 inline-block"/> Principal {result.principalPercent}%</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-white/50 inline-block"/> Interest {result.interestPercent}%</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
