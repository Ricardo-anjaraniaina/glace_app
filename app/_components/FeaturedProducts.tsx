import Image from 'next/image'
import { SHOWCASE_PRODUCTS } from '@/lib/data/showcase'
import { Reveal, Stagger, StaggerItem } from './Motion'
import { TINTS } from './tints'

export function FeaturedProducts() {
  return (
    <section
      id="incontournables"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <Reveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            Coups de cœur
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-semibold text-foreground sm:text-5xl">
            Nos incontournables
          </h2>
          <p className="mt-3 text-base text-muted">
            Découvrez nos glaces préférées.
          </p>
        </div>
        <a
          href="#nos-glaces"
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:text-primary-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Explorer la carte
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </a>
      </Reveal>

      <Stagger className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
        {SHOWCASE_PRODUCTS.map((product) => (
          <StaggerItem key={product.id} className="min-w-[240px] snap-start sm:min-w-0">
            <a
              href="#nos-glaces"
              className="group block h-full rounded-3xl border border-border bg-surface p-4 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className={`relative flex h-48 items-center justify-center overflow-hidden rounded-t-[6rem] rounded-b-2xl p-4 ${TINTS[product.tint]}`}>
                <Image
                  src={product.imageSrc}
                  alt={product.imageAlt}
                  width={product.imageWidth}
                  height={product.imageHeight}
                  sizes="(min-width: 1024px) 260px, 240px"
                  className="max-h-full w-auto max-w-full object-contain transition duration-500 group-hover:-rotate-2 group-hover:scale-110"
                />
              </div>

              <div className="mt-4 px-1 pb-1">
                <p className="text-[11px] font-semibold tracking-wider text-primary uppercase">
                  {product.categoryLabel}
                </p>
                <h3 className="font-editorial mt-1 text-base font-semibold text-foreground">
                  {product.name}
                </h3>
                <p className="mt-1 text-xs text-muted">{product.shortDescriptor}</p>
              </div>
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
