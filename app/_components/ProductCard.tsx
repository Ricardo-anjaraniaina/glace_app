import Image from 'next/image'
import type { ShowcaseProduct } from '@/lib/data/showcase'

interface ProductCardProps {
  product: ShowcaseProduct
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10">
      <div className="flex h-60 items-center justify-center overflow-hidden bg-gradient-to-b from-surface-soft to-peach/30 p-6">
        <Image
          src={product.imageSrc}
          alt={product.imageAlt}
          width={product.imageWidth}
          height={product.imageHeight}
          sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
          className="max-h-full w-auto max-w-full object-contain transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between border-t border-border/70 p-6">
        <div>
          <span className="inline-block rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary ring-1 ring-border">
            {product.categoryLabel}
          </span>
          <h3 className="font-editorial mt-3 text-xl font-semibold text-foreground">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {product.description}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-border/60 pt-4">
          {product.flavors.map((flavor) => {
            const isStrawberry =
              product.hasStrawberryAccent && flavor.toLowerCase() === 'fraise'
            return (
              <span
                key={flavor}
                className={`rounded-full px-3 py-0.5 text-xs font-medium ${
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
