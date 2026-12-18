import Image from 'next/image'
import { SHOWCASE_PRODUCTS } from '@/lib/data/showcase'

export function FeaturedProducts() {
  return (
    <section
      id="incontournables"
      className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-editorial text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Nos incontournables
          </h2>
          <p className="mt-2 text-base text-muted">
            Découvrez nos glaces préférées.
          </p>
        </div>
        <a
          href="#nos-glaces"
          className="text-sm font-semibold text-primary transition hover:text-primary-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Explorer la carte →
        </a>
      </div>

      {/* Ligne horizontale sur desktop, défilement tactile / grille sur mobile */}
      <div className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
        {SHOWCASE_PRODUCTS.map((product) => (
          <a
            key={product.id}
            href="#nos-glaces"
            className="group min-w-[230px] snap-start rounded-3xl border border-border bg-surface p-4 text-center shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-w-0"
          >
            <div className="flex h-48 items-center justify-center rounded-t-[6rem] rounded-b-2xl bg-peach/45 p-4">
              <Image
                src={product.imageSrc}
                alt={product.imageAlt}
                width={product.imageWidth}
                height={product.imageHeight}
                className="max-h-full w-auto max-w-full object-contain transition duration-200 group-hover:scale-[1.03]"
              />
            </div>

            <div className="mt-4 px-1 pb-1">
              <p className="text-[11px] font-semibold tracking-wider text-primary uppercase">
                {product.categoryLabel}
              </p>
              <h3 className="font-editorial mt-1 text-base font-bold text-foreground">
                {product.name}
              </h3>
              <p className="mt-1 text-xs text-muted">
                {product.shortDescriptor}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
