import Image from 'next/image'
import type { ShowcaseProduct } from '@/lib/data/showcase'

interface ProductCardProps {
  product: ShowcaseProduct
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Visuel produit avec proportions préservées */}
      <div className="flex h-64 items-center justify-center bg-background/70 p-6">
        <Image
          src={product.imageSrc}
          alt={product.imageAlt}
          width={product.imageWidth}
          height={product.imageHeight}
          className="max-h-full w-auto max-w-full object-contain transition duration-200 group-hover:scale-[1.02]"
        />
      </div>

      {/* Détails produit */}
      <div className="flex flex-1 flex-col justify-between border-t border-border/70 p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-block rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary ring-1 ring-border">
              {product.category}
            </span>
            {product.priceNote && (
              <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-bold text-foreground">
                {product.priceNote}
              </span>
            )}
          </div>

          <h3 className="font-display mt-3 text-xl font-bold text-foreground">
            {product.name}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-muted">
            {product.description}
          </p>
        </div>

        {/* Saveurs associées à ce visuel */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-border/60 pt-4">
          {product.flavors.map((flavor) => {
            const isStrawberry =
              product.hasStrawberryAccent && flavor.toLowerCase() === 'fraise'
            return (
              <span
                key={flavor}
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  isStrawberry
                    ? 'bg-strawberry/15 text-strawberry'
                    : 'bg-background text-foreground/85'
                }`}
              >
                {flavor}
              </span>
            )
          })}
        </div>
      </div>
    </article>
  )
}
