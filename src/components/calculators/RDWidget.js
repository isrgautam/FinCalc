'use client'
import { useState } from 'react'
import { calculateRD, formatCurrency } from '@/lib/calculators'
import InputSlider from '@/components/ui/InputSlider'
import { ResultItem } from '@/components/ui/ResultCard'

export default function RDWidget() {
  const [monthly, setMonthly] = useState(5000)
  const [rate, setRate] = useState(6.5)
  const [years, setYears] = useState(3)

  const result = calculateRD(monthly, rate, years)

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 space-y-6">
        <InputSlider label="Monthly Deposit" value={monthly} onChange={setMonthly} min={100} max={100000} step={100} prefix="₹" formatValue={v => v >= 1000 ? (v/1000).toFixed(0)+'K' : v} />
        <InputSlider label="Annual Interest Rate" value={rate} onChange={setRate} min={1} max={15} step={0.1} suffix="%" formatValue={v => v.toFixed(1)} />
        <InputSlider label="Time Period" value={years} onChange={setYears} min={1} max={20} step={1} suffix=" yr" />
      </div>

      {result && (
        <div className="bg-gradient-to-br from-violet-600 to-purple-700 p-6">
          <p className="text-violet-200 text-xs font-medium mb-1">Maturity Amount</p>
          <p className="font-display text-4xl font-bold text-white mb-6">{formatCurrency(result.maturityAmount)}</p>
          <div className="space-y-2">
            <ResultItem label="Total Deposited" value={formatCurrency(result.totalDeposited)} />
            <ResultItem label="Interest Earned" value={formatCurrency(result.totalInterest)} />
            <ResultItem label="Maturity Value" value={formatCurrency(result.maturityAmount)} highlight large />
          </div>
        </div>
      )}
    </div>
  )
}
