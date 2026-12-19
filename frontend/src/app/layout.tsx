import type { Metadata } from 'next'
import { Inter, JetBrains_Mono, Caveat, Fraunces } from 'next/font/google'
import './globals.css'
import Header from '../components/Header'

const inter = Inter({ subsets: ['latin'] })
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})
const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-hand',
})
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
})

export const metadata: Metadata = {
  title: 'Patrick B. — Portfolio',
  description: 'Homelab, NixOS, Automation & Software-Projekte — Portfolio von Patrick B.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} ${jetbrainsMono.variable} ${caveat.variable} ${fraunces.variable}`}
      >
        <Header />
        <main className="main-content">
          {children}
        </main>
      </body>
    </html>
  )
}
