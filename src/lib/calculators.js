// Calculator metadata
export const calculators = [
  {
    id: 'emi',
    title: 'EMI Calculator',
    description: 'Calculate your monthly loan installments for home, car, or personal loans.',
    icon: '🏠',
    color: 'from-teal-400 to-cyan-500',
    bg: 'bg-teal-50',
    accent: 'text-teal-600',
    border: 'border-teal-100',
    href: '/calculators/emi',
    category: 'Loans',
  },
  {
    id: 'sip',
    title: 'SIP Calculator',
    description: 'Estimate returns on your Systematic Investment Plan over time.',
    icon: '📈',
    color: 'from-emerald-400 to-teal-500',
    bg: 'bg-emerald-50',
    accent: 'text-emerald-600',
    border: 'border-emerald-100',
    href: '/calculators/sip',
    category: 'Investment',
  },
  {
    id: 'fd',
    title: 'FD Calculator',
    description: 'Calculate maturity amount and interest on Fixed Deposits.',
    icon: '🏦',
    color: 'from-sky-400 to-blue-500',
    bg: 'bg-sky-50',
    accent: 'text-sky-600',
    border: 'border-sky-100',
    href: '/calculators/fd',
    category: 'Investment',
  },
  {
    id: 'rd',
    title: 'RD Calculator',
    description: 'Estimate returns on your Recurring Deposit investments.',
    icon: '💰',
    color: 'from-violet-400 to-purple-500',
    bg: 'bg-violet-50',
    accent: 'text-violet-600',
    border: 'border-violet-100',
    href: '/calculators/rd',
    category: 'Investment',
  },
  {
    id: 'gst',
    title: 'GST Calculator',
    description: 'Add or remove GST from any amount with a single click.',
    icon: '🧾',
    color: 'from-orange-400 to-amber-500',
    bg: 'bg-orange-50',
    accent: 'text-orange-600',
    border: 'border-orange-100',
    href: '/calculators/gst',
    category: 'Tax',
  },
  {
    id: 'compound-interest',
    title: 'Compound Interest',
    description: 'See how your money grows with the power of compounding.',
    icon: '⚡',
    color: 'from-yellow-400 to-orange-500',
    bg: 'bg-yellow-50',
    accent: 'text-yellow-600',
    border: 'border-yellow-100',
    href: '/calculators/compound-interest',
    category: 'Investment',
  },
  {
    id: 'discount',
    title: 'Discount Calculator',
    description: 'Calculate discount amounts and final prices effortlessly.',
    icon: '🏷️',
    color: 'from-pink-400 to-rose-500',
    bg: 'bg-pink-50',
    accent: 'text-pink-600',
    border: 'border-pink-100',
    href: '/calculators/discount',
    category: 'Shopping',
  },
  {
    id: 'roi',
    title: 'ROI Calculator',
    description: 'Measure the return on investment for any project or asset.',
    icon: '🎯',
    color: 'from-indigo-400 to-blue-500',
    bg: 'bg-indigo-50',
    accent: 'text-indigo-600',
    border: 'border-indigo-100',
    href: '/calculators/roi',
    category: 'Investment',
  },
]

// Format currency
export function formatCurrency(amount, currency = '₹') {
  if (isNaN(amount) || amount === null) return `${currency}0`
  return `${currency}${Number(amount).toLocaleString('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  })}`
}

// Format number with commas
export function formatNumber(num) {
  if (isNaN(num)) return '0'
  return Number(num).toLocaleString('en-IN', { maximumFractionDigits: 2 })
}

// ── Calculator Logic ──

// EMI: P * r * (1+r)^n / ((1+r)^n - 1)
export function calculateEMI(principal, annualRate, tenureMonths) {
  const P = parseFloat(principal)
  const r = parseFloat(annualRate) / 12 / 100
  const n = parseFloat(tenureMonths)

  if (!P || !r || !n) return null

  const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
  const totalAmount = emi * n
  const totalInterest = totalAmount - P

  return {
    emi: emi.toFixed(2),
    totalAmount: totalAmount.toFixed(2),
    totalInterest: totalInterest.toFixed(2),
    principal: P,
    principalPercent: ((P / totalAmount) * 100).toFixed(1),
    interestPercent: ((totalInterest / totalAmount) * 100).toFixed(1),
  }
}

// SIP: FV = P × ((1+r)^n - 1) / r × (1+r)
export function calculateSIP(monthlyInvestment, annualReturn, years) {
  const P = parseFloat(monthlyInvestment)
  const r = parseFloat(annualReturn) / 12 / 100
  const n = parseFloat(years) * 12

  if (!P || !r || !n) return null

  const futureValue = P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r)
  const totalInvested = P * n
  const totalGains = futureValue - totalInvested

  return {
    futureValue: futureValue.toFixed(2),
    totalInvested: totalInvested.toFixed(2),
    totalGains: totalGains.toFixed(2),
    returnsPercent: ((totalGains / totalInvested) * 100).toFixed(1),
  }
}

// FD: A = P × (1 + r/n)^(nt)
export function calculateFD(principal, annualRate, years, compoundFrequency = 4) {
  const P = parseFloat(principal)
  const r = parseFloat(annualRate) / 100
  const t = parseFloat(years)
  const n = parseFloat(compoundFrequency)

  if (!P || !r || !t) return null

  const maturityAmount = P * Math.pow(1 + r / n, n * t)
  const totalInterest = maturityAmount - P

  return {
    maturityAmount: maturityAmount.toFixed(2),
    totalInterest: totalInterest.toFixed(2),
    principal: P,
  }
}

// RD: M = R × [(1+i)^n – 1] / (1 – (1+i)^(-1/3))
export function calculateRD(monthlyDeposit, annualRate, years) {
  const R = parseFloat(monthlyDeposit)
  const r = parseFloat(annualRate) / 100 / 4
  const n = parseFloat(years) * 4

  if (!R || !r || !n) return null

  const maturityAmount = R * (Math.pow(1 + r, n) - 1) / (1 - Math.pow(1 + r, -1 / 3))
  const totalDeposited = R * parseFloat(years) * 12
  const totalInterest = maturityAmount - totalDeposited

  return {
    maturityAmount: maturityAmount.toFixed(2),
    totalDeposited: totalDeposited.toFixed(2),
    totalInterest: totalInterest.toFixed(2),
  }
}

// GST
export function calculateGST(amount, gstRate, type = 'add') {
  const A = parseFloat(amount)
  const g = parseFloat(gstRate) / 100

  if (!A || isNaN(g)) return null

  if (type === 'add') {
    const gstAmount = A * g
    const total = A + gstAmount
    return {
      originalAmount: A.toFixed(2),
      gstAmount: gstAmount.toFixed(2),
      totalAmount: total.toFixed(2),
      cgst: (gstAmount / 2).toFixed(2),
      sgst: (gstAmount / 2).toFixed(2),
    }
  } else {
    const originalAmount = A / (1 + g)
    const gstAmount = A - originalAmount
    return {
      originalAmount: originalAmount.toFixed(2),
      gstAmount: gstAmount.toFixed(2),
      totalAmount: A.toFixed(2),
      cgst: (gstAmount / 2).toFixed(2),
      sgst: (gstAmount / 2).toFixed(2),
    }
  }
}

// Compound Interest: A = P(1 + r/n)^(nt)
export function calculateCompoundInterest(principal, rate, time, frequency = 1) {
  const P = parseFloat(principal)
  const r = parseFloat(rate) / 100
  const t = parseFloat(time)
  const n = parseFloat(frequency)

  if (!P || isNaN(r) || !t) return null

  const amount = P * Math.pow(1 + r / n, n * t)
  const interest = amount - P

  return {
    amount: amount.toFixed(2),
    interest: interest.toFixed(2),
    principal: P,
    interestPercent: ((interest / P) * 100).toFixed(1),
  }
}

// Discount
export function calculateDiscount(originalPrice, discountPercent) {
  const P = parseFloat(originalPrice)
  const d = parseFloat(discountPercent)

  if (!P || isNaN(d)) return null

  const discountAmount = (P * d) / 100
  const finalPrice = P - discountAmount
  const savings = discountAmount

  return {
    originalPrice: P.toFixed(2),
    discountAmount: discountAmount.toFixed(2),
    finalPrice: finalPrice.toFixed(2),
    savings: savings.toFixed(2),
  }
}

// ROI: ROI = (Net Profit / Cost of Investment) × 100
export function calculateROI(initialInvestment, finalValue, years = null) {
  const I = parseFloat(initialInvestment)
  const F = parseFloat(finalValue)

  if (!I || !F) return null

  const netProfit = F - I
  const roi = (netProfit / I) * 100
  let annualizedROI = null

  if (years && parseFloat(years) > 0) {
    const t = parseFloat(years)
    annualizedROI = (Math.pow(F / I, 1 / t) - 1) * 100
  }

  return {
    netProfit: netProfit.toFixed(2),
    roi: roi.toFixed(2),
    annualizedROI: annualizedROI ? annualizedROI.toFixed(2) : null,
    initialInvestment: I,
    finalValue: F,
  }
}
