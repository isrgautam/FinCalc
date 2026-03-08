'use client'

export default function InputSlider({ label, value, onChange, min, max, step = 1, prefix = '', suffix = '', formatValue }) {
  const displayValue = formatValue ? formatValue(value) : value

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <div className="flex items-center gap-1 bg-brand-50 border border-brand-100 rounded-lg px-3 py-1.5">
          {prefix && <span className="text-brand-600 text-sm font-semibold">{prefix}</span>}
          <span className="text-brand-700 font-bold text-sm min-w-[60px] text-center">{displayValue}</span>
          {suffix && <span className="text-brand-600 text-sm font-semibold">{suffix}</span>}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full cursor-pointer"
      />
      <div className="flex justify-between text-xs text-gray-400">
        <span>{prefix}{min}{suffix}</span>
        <span>{prefix}{max}{suffix}</span>
      </div>
    </div>
  )
}
