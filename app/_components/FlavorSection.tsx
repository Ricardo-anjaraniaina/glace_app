import { CONFIRMED_FLAVORS } from '@/lib/data/showcase'

export function FlavorSection() {
  return (
    <section
      id="nos-saveurs"
      className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="rounded-[2rem] border border-border bg-surface px-6 py-10 shadow-sm sm:px-10 sm:py-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              Saveurs de Menabe
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Nos saveurs
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Les trois saveurs confirmées sur l&apos;étiquette officielle
            R&amp;H GLACE, accompagnées de notes chocolat et fruitées sur nos
            visuels de cornets et d&apos;esquimaux.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {CONFIRMED_FLAVORS.map((flavor) => (
            <div
              key={flavor.name}
              className="rounded-2xl border border-border bg-surface-soft p-6"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 rounded-full"
                  style={{ backgroundColor: flavor.dotColor }}
                />
                <h3 className="font-editorial text-xl font-bold text-foreground">
                  {flavor.name}
                </h3>
              </div>
              <p className="mt-1.5 text-xs font-semibold text-primary">
                {flavor.sourceNote}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {flavor.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
