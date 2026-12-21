import type { Metadata } from 'next'
import { Inter, Fraunces, JetBrains_Mono, Caveat } from 'next/font/google'
import userJson from '../../public/data/user.json'
import LiftManager from '../components/LiftManager'
import SheetLayer from '../components/desk/SheetLayer'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })
const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat' })

export const metadata: Metadata = {
  title: `${(userJson as { name?: string }).name ?? 'Creative Archive'} — Creative Archive`,
  description:
    'Homelab, NixOS & Automation — kuratiertes Portfolio: selected works, Live-Rack, Projekt-Archiv, Journal.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className={`${inter.variable} ${fraunces.variable} ${jetbrains.variable} ${caveat.variable}`}>
        {children}
        <LiftManager />
        <SheetLayer />
      </body>
    </html>
  )
}