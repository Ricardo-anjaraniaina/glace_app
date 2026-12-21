'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const TABS = [
  { href: '/admin', label: 'Tableau de bord', exact: true },
  { href: '/admin/commandes', label: 'Commandes', exact: false },
  { href: '/admin/stock', label: 'Stock', exact: false },
] as const

export function AdminNav() {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Navigation administration"
      className="flex w-full gap-1 overflow-x-auto rounded-full bg-surface p-1.5 shadow-sm ring-1 ring-border sm:w-fit"
    >
      {TABS.map((tab) => {
        const active = tab.exact
          ? pathname === tab.href
          : pathname.startsWith(tab.href)
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? 'page' : undefined}
            className={`flex-1 rounded-full px-4 py-2 text-center text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:flex-none sm:px-5 ${
              active
                ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25'
                : 'text-foreground/75 hover:text-primary'
            }`}
          >
            {tab.label}
          </Link>
        )
      })}
    </nav>
  )
}
