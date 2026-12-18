'use client'

import Image from 'next/image'
import { MotionConfig, motion } from 'framer-motion'
import { HERO_FEATURED_IMAGE } from '@/lib/data/showcase'

export function HeroSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="accueil"
        className="mx-auto max-w-6xl px-5 pt-8 pb-14 sm:px-8 sm:pt-12 sm:pb-20"
      >
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Colonne gauche : message éditorial */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <p className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-primary uppercase ring-1 ring-border">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Saveurs de Menabe
            </p>

            <h1 className="font-editorial mt-5 text-4xl leading-[1.12] font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]">
              Le plaisir glacé
              <span className="block text-primary">à tout moment !</span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Découvrez les glaces{' '}
              <strong className="font-semibold text-foreground">
                R&amp;H GLACE
              </strong>{' '}
              et laissez-vous tenter par des saveurs gourmandes.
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
                Voir nos saveurs
              </a>
            </div>
          </motion.div>

          {/* Colonne droite : visuel barquette dominant sur fond organique doux */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative flex items-center justify-center lg:col-span-6"
          >
            {/* Fond organique pêche doux */}
            <div
              aria-hidden="true"
              className="absolute h-72 w-72 rounded-[44%_56%_52%_48%/48%_44%_56%_52%] bg-peach sm:h-96 sm:w-96"
            />
            {/* Petite étoile décorative dorée */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="absolute top-4 right-8 h-6 w-6 text-accent sm:right-12"
              fill="currentColor"
            >
              <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
            </svg>
            {/* Petit point bleu */}
            <span
              aria-hidden="true"
              className="absolute bottom-6 left-8 h-3.5 w-3.5 rounded-full bg-primary-bright/70 sm:left-12"
            />

            <div className="relative z-10 w-full max-w-lg px-2 py-4">
              <Image
                src={HERO_FEATURED_IMAGE.src}
                alt={HERO_FEATURED_IMAGE.alt}
                width={HERO_FEATURED_IMAGE.width}
                height={HERO_FEATURED_IMAGE.height}
                priority
                className="h-auto w-full object-contain drop-shadow-md"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
