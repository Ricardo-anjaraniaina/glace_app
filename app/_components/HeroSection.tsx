'use client'

import { useState } from 'react'
import Image from 'next/image'
import { MotionConfig, motion } from 'framer-motion'
import { SHOWCASE_PRODUCTS } from '@/lib/data/showcase'

export function HeroSection() {
  const [selectedId, setSelectedId] = useState(SHOWCASE_PRODUCTS[0].id)
  const selectedProduct =
    SHOWCASE_PRODUCTS.find((item) => item.id === selectedId) ??
    SHOWCASE_PRODUCTS[0]

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="accueil"
        className="mx-auto max-w-6xl px-5 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-16"
      >
        <div className="overflow-hidden rounded-[2rem] border border-border bg-surface shadow-sm">
          <div className="grid items-center gap-8 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-14">
            {/* Message principal à gauche */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="lg:col-span-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-background px-4 py-1.5 text-xs font-semibold tracking-wide text-primary ring-1 ring-border">
                <span className="h-2 w-2 rounded-full bg-accent" />
                Saveurs de Menabe
              </span>

              <h1 className="font-display mt-5 text-4xl leading-[1.1] font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem]">
                Le plaisir glacé à{' '}
                <span className="text-primary">tout moment !</span>
              </h1>

              <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
                Découvrez les saveurs de Menabe à travers les barquettes,
                cornets et esquimaux{' '}
                <strong className="font-semibold text-foreground">
                  R&amp;H GLACE
                </strong>
                .
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#nos-glaces"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Découvrir nos glaces
                </a>
                <a
                  href="#nos-saveurs"
                  className="inline-flex items-center justify-center rounded-full border border-border bg-surface px-6 py-3.5 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Nos saveurs
                </a>
              </div>
            </motion.div>

            {/* Visuel produit vedette à droite */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="lg:col-span-6"
            >
              <div className="relative flex aspect-[4/3] w-full items-center justify-center rounded-3xl bg-background/80 p-6 sm:p-8">
                <Image
                  key={selectedProduct.id}
                  src={selectedProduct.imageSrc}
                  alt={selectedProduct.imageAlt}
                  width={selectedProduct.imageWidth}
                  height={selectedProduct.imageHeight}
                  priority
                  className="max-h-full w-auto max-w-full object-contain transition-opacity duration-200"
                />
              </div>
            </motion.div>
          </div>

          {/* Sélecteur visuel sobre en bas du hero */}
          <div className="border-t border-border bg-surface-soft px-6 py-5 sm:px-10 lg:px-14">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">
                Aperçu de la carte R&amp;H GLACE
              </p>
              <div
                role="tablist"
                aria-label="Choisir un aperçu produit"
                className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap"
              >
                {SHOWCASE_PRODUCTS.map((product) => {
                  const isActive = product.id === selectedProduct.id
                  return (
                    <button
                      key={product.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedId(product.id)}
                      className={`flex items-center gap-2.5 rounded-2xl border px-3 py-2 text-left text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                        isActive
                          ? 'border-primary bg-surface text-primary shadow-sm'
                          : 'border-border bg-surface/70 text-foreground/80 hover:border-primary/40 hover:bg-surface'
                      }`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-background p-1">
                        <Image
                          src={product.imageSrc}
                          alt=""
                          width={product.imageWidth}
                          height={product.imageHeight}
                          className="h-full w-full object-contain"
                        />
                      </span>
                      <span className="leading-tight">{product.shortLabel}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
