import { CONFIRMED_LABEL_FLAVORS } from '@/lib/data/showcase'

export function FlavorSection() {
  return (
    <section
      id="nos-saveurs"
      className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="rounded-[2rem] border border-border bg-surface px-6 py-10 shadow-sm sm:px-10 sm:py-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="inline-block rounded-full bg-background px-3.5 py-1 text-xs font-semibold text-primary ring-1 ring-border">
              Saveurs de Menabe
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Les saveurs signature de l&apos;étiquette
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Les parfums mis à l&apos;honneur sur l&apos;étiquette officielle
            R&amp;H GLACE, complétés selon les formats par le chocolat et la
            fraise.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {CONFIRMED_LABEL_FLAVORS.map((flavor) => (
            <div
              key={flavor.name}
              className="rounded-2xl border border-border bg-surface-soft p-6"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`h-4 w-4 rounded-full ${flavor.swatchClass}`}
                />
                <h3 className="font-display text-xl font-bold text-foreground">
                  {flavor.name}
                </h3>
              </div>
              <p className="mt-1 text-xs font-medium text-primary">
                {flavor.originLabel}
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
