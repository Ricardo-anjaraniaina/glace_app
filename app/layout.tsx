import type { Metadata } from 'next'
import './globals.css'
import { Header } from './_components/Header'
import { Footer } from './_components/Footer'

export const metadata: Metadata = {
  title: 'R&H GLACE — Saveurs de Menabe',
  description:
    'Le plaisir glacé à tout moment ! Découvrez les barquettes, cornets et esquimaux R&H GLACE.',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="fr" className="h-full scroll-smooth antialiased">
      <body
        className="min-h-full flex flex-col overflow-x-hidden bg-background text-foreground"
        suppressHydrationWarning
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
