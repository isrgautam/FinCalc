'use client'
import { useState } from 'react'
import { calculateFD, formatCurrency } from '@/lib/calculators'
import InputSlider from '@/components/ui/InputSlider'
import { ResultItem } from '@/components/ui/ResultCard'

export default function FDWidget() {
  const [principal, setPrincipal] = useState(100000)
  const [rate, setRate] = useState(7)
  const [years, setYears] = useState(3)
  const [freq, setFreq] = useState(4)

  const result = calculateFD(principal, rate, years, freq)

  const freqOptions = [
    { value: 1, label: 'Annually' },
    { value: 2, label: 'Half-yearly' },
    { value: 4, label: 'Quarterly' },
    { value: 12, label: 'Monthly' },
  ]

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 space-y-6">
        <InputSlider label="Principal Amount" value={principal} onChange={setPrincipal} min={1000} max={10000000} step={1000} prefix="₹" formatValue={v => v >= 100000 ? (v/100000).toFixed(1)+'L' : (v/1000).toFixed(0)+'K'} />
        <InputSlider label="Annual Interest Rate" value={rate} onChange={setRate} min={1} max={15} step={0.1} suffix="%" formatValue={v => v.toFixed(1)} />
        <InputSlider label="Duration" value={years} onChange={setYears} min={1} max={10} step={1} suffix=" yr" />

        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Compounding Frequency</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {freqOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => setFreq(opt.value)}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                  freq === opt.value
                    ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-sky-300 hover:text-sky-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {result && (
        <div className="bg-gradient-to-br from-sky-600 to-blue-700 p-6">
          <p className="text-sky-200 text-xs font-medium mb-1">Maturity Amount</p>
          <p className="font-display text-4xl font-bold text-white mb-6">{formatCurrency(result.maturityAmount)}</p>
          <div className="space-y-2">
            <ResultItem label="Principal" value={formatCurrency(result.principal)} />
            <ResultItem label="Interest Earned" value={formatCurrency(result.totalInterest)} />
            <ResultItem label="Total Value" value={formatCurrency(result.maturityAmount)} highlight large />
          </div>
        </div>
      )}
    </div>
  )
}
