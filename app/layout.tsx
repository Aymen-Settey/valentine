import type { Metadata } from 'next'
import { Dancing_Script, Montserrat, Playfair_Display } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })
const dancing = Dancing_Script({ subsets: ['latin'], variable: '--font-dancing' })
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' })

export const metadata: Metadata = {
  title: 'A Romantic Verification',
  description: 'Confirm you possess a heart',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${dancing.variable} ${montserrat.variable} font-sans min-h-screen bg-gradient-to-br from-[#2A0507] to-[#8B1E22] text-[#5D0E11]`}>
        <div className="fixed inset-0 z-[-1] opacity-30 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/black-paper.png")' }}></div>
        {children}
      </body>
    </html>
  )
}
