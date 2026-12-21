'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import {
  SHOWCASE_PRODUCTS,
  type ProductCategorySlug,
} from '@/lib/data/showcase'
import { ProductCard } from './ProductCard'
import { Reveal } from './Motion'

type FilterTab = 'Tout' | ProductCategorySlug

const TABS: readonly FilterTab[] = ['Tout', 'Barquettes', 'Cornets', 'Esquimaux']
const EASE = [0.22, 1, 0.36, 1] as const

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
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24"
    >
      <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            La carte R&amp;H GLACE
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-semibold text-foreground sm:text-5xl">
            Nos glaces
          </h2>
          <p className="mt-3 text-base text-muted">
            Une pause fraîche et gourmande à chaque instant.
          </p>
        </div>

        {/* Onglets de filtre : pastille active qui glisse d'un onglet à l'autre */}
        <LayoutGroup id="category-tabs">
          <div
            role="tablist"
            aria-label="Filtrer par catégorie de glace"
            className="flex w-full gap-0.5 rounded-full bg-surface p-1.5 shadow-sm ring-1 ring-border sm:w-auto sm:gap-1"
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
                  className={`relative flex-1 rounded-full px-2 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors sm:flex-none sm:px-5 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isSelected
                      ? 'text-primary-foreground'
                      : 'text-foreground/75 hover:text-primary'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary/30"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              )
            })}
          </div>
        </LayoutGroup>
      </Reveal>

      <div role="tabpanel" aria-live="polite">
        {/* Panneau produit éditorial mis en avant */}
        <AnimatePresence mode="wait">
          {highlightedProduct && (
            <motion.div
              key={highlightedProduct.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mt-10 overflow-hidden rounded-[2rem] border border-border bg-surface shadow-lg shadow-primary/5"
            >
              <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
                <div className="relative flex items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-peach/70 to-peach/25 p-6 lg:col-span-6">
                  <div
                    aria-hidden="true"
                    className="blob-morph absolute h-64 w-64 bg-white/50"
                  />
                  <Image
                    src={highlightedProduct.imageSrc}
                    alt={highlightedProduct.imageAlt}
                    width={highlightedProduct.imageWidth}
                    height={highlightedProduct.imageHeight}
                    sizes="(min-width: 1024px) 520px, 90vw"
                    className="relative max-h-80 w-auto max-w-full object-contain drop-shadow-xl"
                  />
                </div>

                <div className="lg:col-span-6">
                  <span className="inline-block rounded-full bg-accent/25 px-3.5 py-1 text-xs font-bold text-foreground">
                    {highlightedProduct.categoryLabel}
                  </span>
                  <h3 className="font-editorial mt-4 text-2xl font-semibold text-foreground sm:text-4xl">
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
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cartes complémentaires : apparition/sortie fluide au filtrage */}
        {remainingProducts.length > 0 && (
          <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {remainingProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  )
}
