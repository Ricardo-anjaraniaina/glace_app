import type { Metadata } from 'next'
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { MotionProvider } from './_components/Motion'
import { Header } from './_components/Header'
import { Footer } from './_components/Footer'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

// Police du nom de marque (emplacement logo temporaire)
const brand = localFont({
  src: '../public/font/RusticRoadway.otf',
  variable: '--font-brand-src',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'R&H GLACE — Saveurs de Menabe',
  description:
    'Le plaisir glacé à tout moment ! Découvrez les glaces R&H GLACE : barquettes, esquimaux et yaourts à boire.',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={`${fraunces.variable} ${jakarta.variable} ${brand.variable} h-full scroll-smooth antialiased`}>
      <body
        className="min-h-full flex flex-col overflow-x-hidden bg-background text-foreground"
        suppressHydrationWarning
      >
        <MotionProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  )
}
