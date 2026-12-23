import Link from 'next/link'

export function Footer() {
  return (
    <footer className="relative mt-6 bg-footer-bg text-white">
      {/* Courbe douce en haut du footer */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="block h-8 w-full text-background sm:h-12"
      >
        <path
          fill="currentColor"
          d="M0 0h1440v14c-120 28-240 34-360 22S840 4 720 12 480 46 360 44 120 28 0 14z"
        />
      </svg>

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Colonne marque : emplacement logo réservé en texte temporaire */}
          <div className="lg:col-span-1">
            <p className="font-brand text-2xl leading-none font-normal tracking-wide whitespace-nowrap text-white sm:text-3xl">
              R&amp;H GLACE
            </p>
            <p className="mt-3 text-sm leading-relaxed text-blue-100/80">
              Le plaisir glacé à tout moment !
            </p>
            <p className="mt-1 text-xs font-semibold text-accent">
              Saveurs de Menabe
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-xs font-semibold tracking-wider text-accent uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/85">
              <li>
                <Link
                  href="/"
                  className="inline-block transition hover:translate-x-1 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  href="/#nos-glaces"
                  className="inline-block transition hover:translate-x-1 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Nos glaces
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="inline-block transition hover:translate-x-1 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/#notre-histoire"
                  className="inline-block transition hover:translate-x-1 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Notre histoire
                </Link>
              </li>
            </ul>
          </div>

          {/* Nos gammes */}
          <div>
            <h2 className="text-xs font-semibold tracking-wider text-accent uppercase">
              Nos gammes
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/85">
              <li>
                <Link
                  href="/#nos-glaces"
                  className="inline-block transition hover:translate-x-1 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Barquettes de glace
                </Link>
              </li>
              <li>
                <Link
                  href="/#nos-glaces"
                  className="inline-block transition hover:translate-x-1 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Cornets
                </Link>
              </li>
              <li>
                <Link
                  href="/#nos-glaces"
                  className="inline-block transition hover:translate-x-1 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Esquimaux
                </Link>
              </li>
            </ul>
          </div>

          {/* Saveurs confirmées */}
          <div>
            <h2 className="text-xs font-semibold tracking-wider text-accent uppercase">
              Saveurs confirmées
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-100/85">
              <li>
                <Link
                  href="/#nos-saveurs"
                  className="inline-block transition hover:translate-x-1 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Vanille
                </Link>
              </li>
              <li>
                <Link
                  href="/#nos-saveurs"
                  className="inline-block transition hover:translate-x-1 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Coco
                </Link>
              </li>
              <li>
                <Link
                  href="/#nos-saveurs"
                  className="inline-block transition hover:translate-x-1 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Baobab
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-blue-100/70 sm:flex-row sm:items-center">
          <p>R&amp;H GLACE — Saveurs de Menabe</p>
          <p>Le plaisir glacé à tout moment !</p>
        </div>
      </div>
    </footer>
  )
}
