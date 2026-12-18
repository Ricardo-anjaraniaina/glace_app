'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  SHOWCASE_PRODUCTS,
  type ProductCategorySlug,
} from '@/lib/data/showcase'
import { ProductCard } from './ProductCard'

type FilterTab = 'Tout' | ProductCategorySlug

const TABS: readonly FilterTab[] = ['Tout', 'Barquettes', 'Cornets', 'Esquimaux']

export function ProductCategoryTabs() {
  const [activeTab, setActiveTab] = useState<FilterTab>('Tout')

  const filteredProducts =
    activeTab === 'Tout'
      ? SHOWCASE_PRODUCTS
      : SHOWCASE_PRODUCTS.filter((product) => product.category === activeTab)

  const highlightedProduct = filteredProducts[0]
  const remainingProducts = filteredProducts.slice(1)

  return (
    <section
      id="nos-glaces"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            La carte R&amp;H GLACE
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Nos glaces
          </h2>
          <p className="mt-2 text-base text-muted">
            Une pause fraîche et gourmande à chaque instant.
          </p>
        </div>

        {/* Onglets de filtre fonctionnels */}
        <div
          role="tablist"
          aria-label="Filtrer par catégorie de glace"
          className="flex flex-wrap gap-2"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isSelected
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'border border-border bg-surface text-foreground/80 hover:border-primary/40 hover:text-primary'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>
      </div>

      {/* Panneau produit éditorial mis en avant */}
      {highlightedProduct && (
        <div className="mt-10 overflow-hidden rounded-[2rem] border border-border bg-surface shadow-sm">
          <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
            <div className="flex items-center justify-center rounded-3xl bg-peach/45 p-6 lg:col-span-6">
              <Image
                src={highlightedProduct.imageSrc}
                alt={highlightedProduct.imageAlt}
                width={highlightedProduct.imageWidth}
                height={highlightedProduct.imageHeight}
                className="max-h-80 w-auto max-w-full object-contain"
              />
            </div>

            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-accent/25 px-3.5 py-1 text-xs font-bold text-foreground">
                {highlightedProduct.categoryLabel}
              </span>
              <h3 className="font-editorial mt-4 text-2xl font-bold text-foreground sm:text-3xl">
                {highlightedProduct.name}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {highlightedProduct.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {highlightedProduct.flavors.map((flavor) => {
                  const isStrawberry =
                    highlightedProduct.hasStrawberryAccent &&
                    flavor.toLowerCase() === 'fraise'
                  return (
                    <span
                      key={flavor}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                        isStrawberry
                          ? 'bg-strawberry/15 text-strawberry'
                          : 'bg-background text-foreground ring-1 ring-border'
                      }`}
                    >
                      {flavor}
                    </span>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cartes complémentaires */}
      {remainingProducts.length > 0 && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {remainingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}
