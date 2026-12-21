'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { HERO_FEATURED_IMAGE } from '@/lib/data/showcase'

const EASE = [0.22, 1, 0.36, 1] as const

const FLAVOR_CHIPS = [
  { label: 'Vanille', color: '#F5E3B3', pos: 'left-0 top-10 sm:-left-2', delay: 0 },
  { label: 'Coco', color: '#FFFFFF', pos: 'right-0 top-1/3 sm:-right-2', delay: 1.2 },
  { label: 'Baobab', color: '#F5AE16', pos: 'bottom-8 left-4 sm:left-2', delay: 2.1 },
] as const

const HEADING_LINES = ['Le plaisir glacé', 'à tout moment !']

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  // Parallaxe légère : le produit remonte un peu plus lentement que la page
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 50])
  const blobY = useTransform(scrollYProgress, [0, 1], [0, -30])

  return (
    <section
      id="accueil"
      ref={ref}
      className="mx-auto max-w-6xl px-5 pt-8 pb-14 sm:px-8 sm:pt-14 sm:pb-24"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Colonne gauche : message éditorial */}
        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-primary uppercase shadow-sm ring-1 ring-border"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Saveurs de Menabe
          </motion.p>

          <h1 className="font-editorial mt-6 text-[2.6rem] leading-[1.05] font-semibold text-foreground sm:text-6xl lg:text-[4.25rem]">
            {HEADING_LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.15 + i * 0.12 }}
                  className={`block ${i === 1 ? 'text-primary italic' : ''}`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
            className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg"
          >
            Découvrez les glaces{' '}
            <strong className="font-semibold text-foreground">R&amp;H GLACE</strong>{' '}
            et laissez-vous tenter par des saveurs gourmandes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.65 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/boutique"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:bg-primary-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Commander en boutique
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <a
                href="#nos-glaces"
                className="inline-flex items-center justify-center rounded-full border border-border bg-surface px-6 py-3.5 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Découvrir nos glaces
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Colonne droite : visuel produit dominant */}
        <div className="relative flex items-center justify-center lg:col-span-6">
          <motion.div
            style={{ y: blobY }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: EASE }}
            aria-hidden="true"
            className="blob-morph absolute h-72 w-72 bg-gradient-to-br from-peach to-[#FBEFD9] sm:h-[26rem] sm:w-[26rem]"
          />
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
            className="absolute h-80 w-80 rounded-full border border-dashed border-primary/20 sm:h-[30rem] sm:w-[30rem]"
          />

          {/* Étoile dorée */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="absolute top-2 right-8 h-7 w-7 text-accent sm:right-12"
            fill="currentColor"
            animate={{ rotate: [0, 20, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
          </motion.svg>
          <motion.span
            aria-hidden="true"
            className="absolute right-4 bottom-12 h-3.5 w-3.5 rounded-full bg-primary-bright/70"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.div
            style={{ y: imageY }}
            initial={{ opacity: 0, y: 40, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.2 }}
            className="relative z-10 w-full max-w-lg px-2 py-4"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Image
                src={HERO_FEATURED_IMAGE.src}
                alt={HERO_FEATURED_IMAGE.alt}
                width={HERO_FEATURED_IMAGE.width}
                height={HERO_FEATURED_IMAGE.height}
                priority
                sizes="(min-width: 1024px) 512px, 90vw"
                className="h-auto w-full object-contain drop-shadow-[0_24px_30px_rgba(6,74,155,0.22)]"
              />
            </motion.div>
          </motion.div>

          {/* Pastilles des saveurs confirmées */}
          {FLAVOR_CHIPS.map((chip) => (
            <motion.span
              key={chip.label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.9 + chip.delay * 0.15 },
                scale: { duration: 0.5, delay: 0.9 + chip.delay * 0.15 },
                y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: chip.delay },
              }}
              className={`absolute z-20 inline-flex items-center gap-2 rounded-full bg-surface/95 px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-md ring-1 ring-border backdrop-blur ${chip.pos}`}
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full ring-1 ring-black/10"
                style={{ backgroundColor: chip.color }}
              />
              {chip.label}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
