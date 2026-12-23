'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { FiPhone } from 'react-icons/fi'
import { CONTACT } from '@/lib/data/showcase'

const NAV_LINKS = [
  { href: '/#accueil', label: 'Accueil' },
  { href: '/#nos-glaces', label: 'Nos glaces' },
  { href: '/#nos-saveurs', label: 'Nos saveurs' },
  { href: '/#notre-histoire', label: 'Notre histoire' },
  { href: '/#contact', label: 'Contact' },
] as const

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-30 border-b backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'border-border/80 bg-background/90 shadow-[0_8px_30px_-12px_rgba(6,74,155,0.18)]'
          : 'border-transparent bg-background/60'
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 transition-all duration-300 sm:gap-6 sm:px-8 ${scrolled ? 'py-2.5' : 'py-4'}`}
      >
        {/* Emplacement logo réservé : texte temporaire sobre sans utiliser l'étiquette */}
        <Link
          href="/"
          aria-label="R&H GLACE — Retour à l'accueil"
          className="font-brand shrink-0 rounded-md px-1 py-0.5 text-xl leading-none min-[400px]:text-2xl sm:text-3xl font-normal tracking-wide text-primary transition-colors hover:text-primary-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          R&amp;H Glace
        </Link>

        {/* Navigation principale centrée */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link rounded-md px-1 py-1 text-sm font-medium text-foreground/80 transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Appel + Menu mobile */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={CONTACT.phoneHref}
            aria-label={`Appeler ${CONTACT.name} au ${CONTACT.phone}`}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5"
          >
            <FiPhone aria-hidden="true" className="h-4 w-4" />
            Appeler
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Panneau de navigation mobile */}
      <AnimatePresence initial={false}>
      {menuOpen && (
        <motion.nav
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ overflow: 'hidden' }}
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="border-t border-border bg-surface px-5 lg:hidden"
        >
          <div className="py-4">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition hover:bg-background hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
          </div>
        </motion.nav>
      )}
      </AnimatePresence>
    </header>
  )
}
