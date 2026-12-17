import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'

async function ProductCatalog() {
  const supabase = await createClient()

  const { data: products, error } = await supabase
    .from('products')
    .select('id, name, description, price, image_url, is_available, categories(name)')
    .order('name')

  if (error) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
        Erreur de chargement : {error.message}
      </div>
    )
  }

  if (!products || products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center text-muted">
        Aucune glace disponible pour le moment.
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => {
        const category = Array.isArray(product.categories)
          ? product.categories[0]
          : product.categories

        return (
          <article
            key={product.id}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition hover:shadow-md"
          >
            {/* Zone image */}
            <div className="flex h-40 items-center justify-center bg-linear-to-br from-sky-50 via-blue-50 to-amber-50">
              {product.image_url ? (
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-sm font-medium text-muted/70">
                  Photo à venir
                </span>
              )}
            </div>

            {/* Contenu */}
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                {category?.name && (
                  <span className="inline-block rounded-full bg-surface-muted px-2.5 py-0.5 text-xs font-medium text-primary">
                    {category.name}
                  </span>
                )}
                <h2 className="mt-2 text-lg font-semibold">{product.name}</h2>
                {product.description && (
                  <p className="mt-1 text-sm text-muted">
                    {product.description}
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <span className="text-base font-bold">
                  {product.price.toLocaleString('fr-FR')} Ar
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    product.is_available
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-rose-50 text-rose-600'
                  }`}
                >
                  {product.is_available ? 'Disponible' : 'Rupture'}
                </span>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      {/* Bannière (pré-rendue immédiatement) */}
      <section className="mb-8">
        <span className="inline-block rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-primary">
          Saveurs de Menabe
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          R&amp;H Glace — Notre Carte
        </h1>
        <p className="mt-2 max-w-xl text-muted">
          Le plaisir glacé à tout moment ! Barquettes, esquimaux et yaourts à boire.
        </p>
      </section>

      {/* Catalogue (chargé dans Suspense sans bloquer la page) */}
      <Suspense
        fallback={
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-2xl border border-border bg-surface-muted/50"
              />
            ))}
          </div>
        }
      >
        <ProductCatalog />
      </Suspense>
    </div>
  )
}
