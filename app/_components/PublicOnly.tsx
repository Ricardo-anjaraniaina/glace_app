'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'

/** Masque l'habillage du site public (header, footer) dans l'espace admin. */
export function PublicOnly({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return null
  return <>{children}</>
}
