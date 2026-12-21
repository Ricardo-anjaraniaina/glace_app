const ITEMS = [
  'Vanille',
  'Coco',
  'Baobab',
  'Saveurs de Menabe',
  'Le plaisir glacé à tout moment !',
]

/** Bandeau défilant décoratif (masqué des lecteurs d'écran, figé si mouvement réduit). */
export function FlavorMarquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div
      aria-hidden="true"
      className="marquee relative overflow-hidden border-y border-primary/10 bg-primary py-4 text-primary-foreground"
    >
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {[...row, ...row].map((label, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-editorial text-xl italic sm:text-2xl">{label}</span>
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-accent" fill="currentColor">
              <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  )
}
