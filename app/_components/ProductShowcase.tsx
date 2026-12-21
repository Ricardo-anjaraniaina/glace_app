import { SHOWCASE_PRODUCTS } from '@/lib/data/showcase'
import { ProductCard } from './ProductCard'

export function ProductShowcase() {
  return (
    <section
      id="nos-glaces"
      className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="max-w-2xl">
        <span className="inline-block rounded-full bg-surface px-3.5 py-1 text-xs font-semibold text-primary ring-1 ring-border">
          Nos glaces
        </span>
        <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Barquettes, cornets et esquimaux
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Retrouvez les créations glacées R&amp;H GLACE à déguster seul ou à
          partager.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {SHOWCASE_PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
