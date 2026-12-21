'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { ShopCategory, ShopProduct } from '@/lib/data/products'
import { useCart } from '@/app/_components/CartProvider'

interface BoutiqueClientProps {
  categories: ShopCategory[]
  products: ShopProduct[]
}

function resolveProductImage(product: ShopProduct): string | null {
  if (product.image_url) return product.image_url

  const slug = product.slug.toLowerCase()
  const catSlug = product.category?.slug?.toLowerCase() ?? ''

  if (slug.includes('barquette') || catSlug.includes('barquette')) {
    return '/images/Pot de glace R&H aux trois saveurs.png'
  }
  if (slug.includes('esquimau') || catSlug.includes('esquimau')) {
    return '/images/Trio de glaces givrées aux fruits et chocolat.png'
  }
  if (slug.includes('cornet') || catSlug.includes('cornet')) {
    return '/images/Trio de cornets glacés gourmands.png'
  }
  return null
}

export function BoutiqueClient({ categories, products }: BoutiqueClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [justAddedId, setJustAddedId] = useState<string | null>(null)
  const [feedbackError, setFeedbackError] = useState<string | null>(null)

  const { addItem, pendingActionId, totalCount, subtotal } = useCart()

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return products
    return products.filter((p) => p.category?.slug === selectedCategory)
  }, [products, selectedCategory])

  const getQty = (id: string) => quantities[id] ?? 1

  const setQty = (id: string, next: number) => {
    setQuantities((prev) => ({ ...prev, [id]: Math.max(1, Math.min(20, next)) }))
  }

  const handleAdd = async (product: ShopProduct) => {
    setFeedbackError(null)
    const qty = getQty(product.id)
    const imageUrl = resolveProductImage(product)

    const res = await addItem(
      {
        productId: product.id,
        name: product.name,
        price: product.price,
        imageUrl,
        categoryName: product.category?.name ?? null,
        isAvailable: product.is_available,
      },
      qty
    )

    if (!res.ok) {
      setFeedbackError(res.error ?? 'Impossible d’ajouter au panier.')
      return
    }

    setJustAddedId(product.id)
    setQty(product.id, 1)
    setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr))
    }, 1800)
  }

  return (
    <div>
      {/* Barre filtres + résumé panier */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Filtrer la boutique par catégorie"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              selectedCategory === 'all'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'border border-border bg-surface-soft text-foreground/80 hover:border-primary/40 hover:text-primary'
            }`}
          >
            Tout ({products.length})
          </button>

          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.slug
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isSelected
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'border border-border bg-surface-soft text-foreground/80 hover:border-primary/40 hover:text-primary'
                }`}
              >
                {cat.name}
              </button>
            )
          })}
        </div>

        <Link
          href="/panier"
          className="inline-flex items-center justify-between gap-3 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground shadow-sm transition hover:opacity-95"
        >
          <span>Voir mon panier ({totalCount})</span>
          <span>{subtotal.toLocaleString('fr-FR')} Ar</span>
        </Link>
      </div>

      {feedbackError && (
        <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {feedbackError}
        </div>
      )}

      {/* Grille des produits */}
      {filteredProducts.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-border bg-surface p-12 text-center text-muted">
          Aucun produit disponible dans cette catégorie pour le moment.
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const imageSrc = resolveProductImage(product)
            const qty = getQty(product.id)
            const isPending = pendingActionId === product.id
            const isAdded = justAddedId === product.id

            return (
              <article
                key={product.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition hover:shadow-md"
              >
                <div className="flex h-52 items-center justify-center bg-surface-soft p-5">
                  {imageSrc ? (
                    <Image
                      src={imageSrc}
                      alt={product.name}
                      width={600}
                      height={450}
                      className="max-h-full w-auto max-w-full object-contain"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-2xl bg-peach/45 px-4 text-center text-sm font-semibold text-primary">
                      R&amp;H GLACE
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between border-t border-border/70 p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      {product.category?.name && (
                        <span className="inline-block rounded-full bg-background px-3 py-0.5 text-xs font-semibold text-primary ring-1 ring-border">
                          {product.category.name}
                        </span>
                      )}
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          product.is_available
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-600'
                        }`}
                      >
                        {product.is_available ? 'Disponible' : 'Rupture'}
                      </span>
                    </div>

                    <h2 className="font-editorial mt-3 text-lg font-bold text-foreground">
                      {product.name}
                    </h2>

                    {product.description && (
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {product.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 border-t border-border/60 pt-4">
                    <p className="text-xl font-extrabold text-primary">
                      {product.price.toLocaleString('fr-FR')} Ar
                    </p>

                    <div className="mt-3 flex items-center gap-2.5">
                      {/* Sélecteur de quantité */}
                      <div className="inline-flex items-center rounded-full border border-border bg-surface-soft">
                        <button
                          type="button"
                          onClick={() => setQty(product.id, qty - 1)}
                          disabled={!product.is_available || qty <= 1}
                          aria-label={`Diminuer la quantité de ${product.name}`}
                          className="h-9 w-9 text-base font-bold text-foreground transition hover:text-primary disabled:opacity-40"
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-sm font-bold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(product.id, qty + 1)}
                          disabled={!product.is_available}
                          aria-label={`Augmenter la quantité de ${product.name}`}
                          className="h-9 w-9 text-base font-bold text-foreground transition hover:text-primary disabled:opacity-40"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        disabled={!product.is_available || isPending}
                        className={`flex-1 rounded-full px-4 py-2.5 text-sm font-semibold shadow-sm transition disabled:cursor-not-allowed disabled:opacity-50 ${
                          isAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-primary text-primary-foreground hover:bg-primary-bright'
                        }`}
                      >
                        {isPending
                          ? 'Ajout...'
                          : isAdded
                            ? 'Ajouté ✓'
                            : 'Ajouter au panier'}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
