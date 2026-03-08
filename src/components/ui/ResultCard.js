export function ResultItem({ label, value, highlight = false, large = false }) {
  return (
    <div className={`flex items-center justify-between py-3 ${highlight ? 'border-t border-white/20 mt-2 pt-4' : 'border-b border-white/10'}`}>
      <span className={`${large ? 'text-sm' : 'text-xs'} text-white/80 font-medium`}>{label}</span>
      <span className={`font-bold font-display ${large ? 'text-xl' : 'text-base'} text-white`}>{value}</span>
    </div>
  )
}

export function ResultCard({ title, children, icon }) {
  return (
    <div className="result-card">
      <div className="flex items-center gap-3 mb-4">
        {icon && <span className="text-2xl">{icon}</span>}
        <h3 className="font-display font-semibold text-white text-lg">{title}</h3>
      </div>
      <div className="space-y-1">{children}</div>
    </div>
  )
}

export function DonutChart({ principalPercent, interestPercent }) {
  const r = 48
  const circumference = 2 * Math.PI * r
  const principalDash = (principalPercent / 100) * circumference

  return (
    <div className="flex items-center justify-center">
      <svg width="120" height="120" className="-rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="14" />
        <circle
          cx="60" cy="60" r={r} fill="none"
          stroke="#5eead4"
          strokeWidth="14"
          strokeDasharray={`${principalDash} ${circumference}`}
          strokeLinecap="round"
        />
        <circle
          cx="60" cy="60" r={r} fill="none"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="14"
          strokeDasharray={`${circumference - principalDash} ${circumference}`}
          strokeDashoffset={-principalDash}
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
