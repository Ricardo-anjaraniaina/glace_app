import { Suspense } from 'react'
import { getShopCatalog } from '@/lib/data/products'
import { BoutiqueClient } from './_components/BoutiqueClient'

async function BoutiqueContent() {
  const { categories, products, error } = await getShopCatalog()

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
        Impossible de charger la boutique : {error}
      </div>
    )
  }

  return <BoutiqueClient categories={categories} products={products} />
}

export default function BoutiquePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
          R&amp;H GLACE — Saveurs de Menabe
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Boutique en ligne
        </h1>
        <p className="mt-2 text-base text-muted">
          Choisissez vos glaces et ajoutez-les à votre panier en un clic.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-3xl border border-border bg-surface"
              />
            ))}
          </div>
        }
      >
        <BoutiqueContent />
      </Suspense>
    </div>
  )
}
