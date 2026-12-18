export function Footer() {
  return (
    <footer className="relative mt-6 bg-footer-bg text-white">
      {/* Courbe douce en haut du footer */}
      <div
        aria-hidden="true"
        className="h-6 w-full rounded-b-[2rem] bg-background"
      />

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Colonne marque : emplacement logo réservé en texte temporaire */}
          <div className="lg:col-span-1">
            <p className="text-base font-bold tracking-[0.14em] text-white uppercase">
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
                <a
                  href="#accueil"
                  className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Accueil
                </a>
              </li>
              <li>
                <a
                  href="#nos-glaces"
                  className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Nos glaces
                </a>
              </li>
              <li>
                <a
                  href="#nos-saveurs"
                  className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Nos saveurs
                </a>
              </li>
              <li>
                <a
                  href="#notre-histoire"
                  className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Notre histoire
                </a>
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
                <a
                  href="#nos-glaces"
                  className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Barquettes de glace
                </a>
              </li>
              <li>
                <a
                  href="#nos-glaces"
                  className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Cornets
                </a>
              </li>
              <li>
                <a
                  href="#nos-glaces"
                  className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Esquimaux
                </a>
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
                <a
                  href="#nos-saveurs"
                  className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Vanille
                </a>
              </li>
              <li>
                <a
                  href="#nos-saveurs"
                  className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Coco
                </a>
              </li>
              <li>
                <a
                  href="#nos-saveurs"
                  className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Baobab
                </a>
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
