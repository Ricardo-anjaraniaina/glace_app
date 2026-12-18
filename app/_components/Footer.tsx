import Image from 'next/image'
import { BRAND_LABEL } from '@/lib/data/showcase'

export function Footer() {
  return (
    <footer className="mt-8 border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-3.5">
          <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-lg border border-border bg-background">
            <Image
              src={BRAND_LABEL.src}
              alt="R&H GLACE"
              width={BRAND_LABEL.width}
              height={BRAND_LABEL.height}
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <p className="font-display text-base font-extrabold text-primary">
              R&amp;H GLACE
            </p>
            <p className="text-xs text-muted">
              Le plaisir glacé à tout moment ! — Saveurs de Menabe
            </p>
          </div>
        </div>

        <nav
          aria-label="Pied de page"
          className="flex flex-wrap items-center gap-5 text-xs font-medium text-muted"
        >
          <a
            href="#accueil"
            className="transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Accueil
          </a>
          <a
            href="#nos-glaces"
            className="transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Nos glaces
          </a>
          <a
            href="#nos-saveurs"
            className="transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Nos saveurs
          </a>
          <a
            href="#marque"
            className="transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            La marque
          </a>
        </nav>
      </div>
    </footer>
  )
}
