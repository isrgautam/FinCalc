import './globals.css'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

export const metadata = {
  title: {
    default: 'FinCalc — Smart Financial Calculators',
    template: '%s | FinCalc'
  },
  description: 'Free online financial calculators for EMI, SIP, FD, RD, GST, Compound Interest, Discount, and ROI. Make smarter financial decisions instantly.',
  keywords: 'EMI calculator, SIP calculator, FD calculator, RD calculator, GST calculator, compound interest calculator, financial calculators',
  authors: [{ name: 'FinCalc' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://fincalc.app',
    siteName: 'FinCalc',
    title: 'FinCalc — Smart Financial Calculators',
    description: 'Free online financial calculators. EMI, SIP, FD, RD, GST and more.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FinCalc — Smart Financial Calculators',
    description: 'Free online financial calculators. Make smarter financial decisions instantly.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
