# FinCalc — Smart Financial Calculators

A modern, fully-featured financial calculator platform built with Next.js 14, Tailwind CSS, and JavaScript.

## 🚀 Features

- **8 Financial Calculators**: EMI, SIP, FD, RD, GST, Compound Interest, Discount, ROI
- **Modern UI**: Fintech SaaS aesthetic with teal/brand color palette
- **Fully Responsive**: Mobile-first design
- **SEO Optimized**: Metadata, structured content, FAQ sections per calculator
- **Interactive Sliders**: Real-time calculation as you drag
- **Google AdSense Ready**: Ad placeholder slots pre-built
- **Zero Dependencies**: Pure JS math, no chart libraries needed

## 📁 Project Structure

```
finance-calculators/
├── src/
│   ├── app/
│   │   ├── layout.js              # Root layout with Navbar + Footer
│   │   ├── page.js                # Home page
│   │   ├── globals.css            # Global styles + Tailwind
│   │   ├── about/page.js          # About page
│   │   ├── contact/page.js        # Contact page
│   │   └── calculators/
│   │       ├── page.js            # Calculators index
│   │       ├── emi/page.js
│   │       ├── sip/page.js
│   │       ├── fd/page.js
│   │       ├── rd/page.js
│   │       ├── gst/page.js
│   │       ├── compound-interest/page.js
│   │       ├── discount/page.js
│   │       └── roi/page.js
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.js          # Responsive navbar with dropdown
│   │   │   └── Footer.js          # Full footer with links
│   │   ├── ui/
│   │   │   ├── CalculatorCard.js  # Reusable card component
│   │   │   ├── InputSlider.js     # Slider + label component
│   │   │   ├── ResultCard.js      # Result display + donut chart
│   │   │   └── FAQ.js             # Accordion FAQ component
│   │   └── calculators/
│   │       ├── CalculatorLayout.js  # Shared calculator page layout
│   │       ├── EMIWidget.js
│   │       ├── SIPWidget.js
│   │       ├── FDWidget.js
│   │       ├── RDWidget.js
│   │       ├── GSTWidget.js
│   │       ├── CompoundInterestWidget.js
│   │       ├── DiscountWidget.js
│   │       └── ROIWidget.js
│   └── lib/
│       └── calculators.js         # All math formulas + data
├── package.json
├── next.config.js
├── tailwind.config.js
└── postcss.config.js
```

## ⚙️ Installation & Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Steps

```bash
# 1. Navigate to project folder
cd finance-calculators

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open browser at:
http://localhost:3000
```

### Build for Production

```bash
npm run build
npm run start
```

### Static Export (for hosting on Vercel/Netlify/GitHub Pages)

The project is already configured for static export in `next.config.js`:

```bash
npm run build
# Output folder: ./out
```

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Deploy the ./out folder to Netlify
```

## 💡 Calculator Formulas

| Calculator | Formula |
|---|---|
| EMI | `P × r × (1+r)^n / ((1+r)^n - 1)` |
| SIP | `P × ((1+r)^n - 1) / r × (1+r)` |
| FD | `P × (1 + r/n)^(nt)` |
| RD | `R × [(1+i)^n – 1] / [1 – (1+i)^(-1/3)]` |
| GST | `Amount × (1 + GST%/100)` |
| Compound Interest | `P × (1 + r/n)^(nt)` |
| Discount | `Price × (Discount% / 100)` |
| ROI | `(Final - Initial) / Initial × 100` |

## 🎨 Design System

- **Font**: Sora (headings) + DM Sans (body)
- **Primary Color**: Teal (`#14b8a6`)
- **Style**: Clean, minimal fintech SaaS
- **Animations**: CSS-only fade-up, slide, float

## 📢 Google AdSense Integration

Ad placeholders are already placed in:
1. **CalculatorLayout.js** — 728×90 leaderboard + 300×250 sidebar
2. **Footer.js** — 728×90 footer banner
3. **Calculators index** — 728×90 above grid

Replace `.ad-placeholder` divs with AdSense `<ins>` tags.

## 🛠️ Adding a New Calculator

1. Add entry to `src/lib/calculators.js` (data array + math function)
2. Create `src/components/calculators/NewWidget.js`
3. Create `src/app/calculators/new-calc/page.js`
4. Calculator automatically appears in navbar dropdown, home grid, and footer

## 📄 License

MIT — Free to use and modify.
