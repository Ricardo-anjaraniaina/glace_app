import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "R&H Glace — Saveurs de Menabe",
  description: "Le plaisir glacé à tout moment ! Glaces en barquette, esquimaux et yaourts à boire.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col bg-background text-foreground"
        suppressHydrationWarning
      >
        {/* Barre de navigation globale */}
        <header className="sticky top-0 z-10 border-b border-border bg-surface/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-primary"
            >
              R&amp;H <span className="text-accent">Glace</span>
            </Link>

            <nav className="flex items-center gap-6 text-sm font-medium text-muted">
              <Link href="/" className="transition hover:text-foreground">
                Catalogue
              </Link>
              <Link href="/cart" className="transition hover:text-foreground">
                Panier
              </Link>
              <Link
                href="/login"
                className="rounded-full bg-primary px-4 py-1.5 text-primary-foreground transition hover:opacity-90"
              >
                Connexion
              </Link>
            </nav>
          </div>
        </header>

        {/* Contenu de la page active */}
        <main className="flex-1">{children}</main>

        {/* Pied de page global */}
        <footer className="border-t border-border bg-surface-muted/60">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-muted sm:flex-row">
            <span>© 2026 R&amp;H Glace</span>
            <span>Le plaisir glacé à tout moment — Saveurs de Menabe</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
