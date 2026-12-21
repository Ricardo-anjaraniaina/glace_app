import { CONFIRMED_FLAVORS } from '@/lib/data/showcase'
import { Reveal, Stagger, StaggerItem } from './Motion'

export function FlavorSection() {
  return (
    <section
      id="nos-saveurs"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20"
    >
      <Reveal className="relative overflow-hidden rounded-[2rem] border border-border bg-surface px-6 py-10 shadow-sm sm:px-10 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
        />
        <div className="relative flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              Saveurs de Menabe
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold text-foreground sm:text-5xl">
              Nos saveurs
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Les trois saveurs confirmées sur l&apos;étiquette officielle
            R&amp;H GLACE, accompagnées de notes chocolat et fruitées sur nos
            visuels de cornets et d&apos;esquimaux.
          </p>
        </div>

        <Stagger className="relative mt-10 grid gap-5 md:grid-cols-3">
          {CONFIRMED_FLAVORS.map((flavor) => (
            <StaggerItem key={flavor.name}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-surface-soft p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ backgroundColor: flavor.dotColor }}
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-8 -bottom-8 h-28 w-28 rounded-full opacity-20 transition-transform duration-500 group-hover:scale-150"
                  style={{ backgroundColor: flavor.dotColor }}
                />
                <div className="relative flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 rounded-full ring-2 ring-white shadow-sm"
                    style={{ backgroundColor: flavor.dotColor }}
                  />
                  <h3 className="font-editorial text-2xl font-semibold text-foreground">
                    {flavor.name}
                  </h3>
                </div>
                <p className="relative mt-2 text-xs font-semibold text-primary">
                  {flavor.sourceNote}
                </p>
                <p className="relative mt-3 text-sm leading-relaxed text-muted">
                  {flavor.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Reveal>
    </section>
  )
}
