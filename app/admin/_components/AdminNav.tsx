'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiArchive, FiArrowLeft, FiBarChart2, FiGrid, FiShoppingBag } from 'react-icons/fi'

const TABS = [
  { href: '/admin', label: 'Tableau de bord', icon: FiGrid },
  { href: '/admin/commandes', label: 'Commandes', icon: FiShoppingBag },
  { href: '/admin/stock', label: 'Stock', icon: FiArchive },
  { href: '/admin/statistiques', label: 'Statistiques', icon: FiBarChart2 },
] as const

/** Barre latérale sur grand écran, barre d'onglets en haut sur mobile. */
export function AdminNav() {
  const pathname = usePathname()

  return (
    <aside className="sticky top-0 z-30 flex flex-col border-b border-border bg-surface lg:h-screen lg:w-64 lg:shrink-0 lg:border-r lg:border-b-0">
      <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-2 lg:block lg:px-6 lg:pt-7 lg:pb-6">
        <Link
          href="/admin"
          className="font-brand rounded-md text-2xl leading-none tracking-wide text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:text-3xl"
        >
          R&amp;H Glace
        </Link>
        <p className="hidden text-xs font-semibold tracking-[0.16em] text-muted uppercase lg:mt-2 lg:block">
          Administration
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-primary lg:hidden"
        >
          <FiArrowLeft aria-hidden="true" /> Le site
        </Link>
      </div>

      <nav
        aria-label="Navigation administration"
        className="flex gap-1 px-3 pt-1 pb-3 lg:flex-1 lg:flex-col lg:overflow-y-auto lg:px-4"
      >
        {TABS.map(({ href, label, icon: Icon }) => {
          const active = href === '/admin' ? pathname === href : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`flex min-w-0 flex-1 flex-col items-center gap-1 rounded-xl px-1 py-2 text-center text-[11px] leading-tight font-semibold transition-colors sm:text-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-bright lg:flex-none lg:flex-row lg:gap-3 lg:px-4 lg:py-3 lg:text-left ${
                active
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground/75 hover:bg-primary/5 hover:text-primary'
              }`}
            >
              <Icon aria-hidden="true" className="h-[18px] w-[18px] shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="hidden border-t border-border p-4 lg:block">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-muted transition-colors hover:bg-primary/5 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
        >
          <FiArrowLeft aria-hidden="true" className="h-[18px] w-[18px]" />
          Retour au site
        </Link>
      </div>
    </aside>
  )
}
