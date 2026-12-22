import type { Metadata } from 'next'
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { MotionProvider } from './_components/Motion'
import { CartProvider } from './_components/CartProvider'
import { Header } from './_components/Header'
import { Footer } from './_components/Footer'
import { PublicOnly } from './_components/PublicOnly'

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
    'Le plaisir glacé à tout moment ! Découvrez et commandez les glaces R&H GLACE.',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={`${fraunces.variable} ${jakarta.variable} ${brand.variable} h-full scroll-smooth antialiased`}>
      <body
        className="min-h-full flex flex-col overflow-x-hidden bg-background text-foreground"
        suppressHydrationWarning
      >
        <MotionProvider>
          <CartProvider>
            <PublicOnly>
              <Header />
            </PublicOnly>
            <main className="flex-1">{children}</main>
            <PublicOnly>
              <Footer />
            </PublicOnly>
          </CartProvider>
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  )
}
