'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import type { User } from '@supabase/supabase-js'

export function getDisplayName(user: User): string {
  const meta = user.user_metadata as { full_name?: string } | undefined
  const name = meta?.full_name?.trim()
  return name || user.email?.split('@')[0] || 'Mon compte'
}

export function getInitials(user: User): string {
  const parts = getDisplayName(user).split(/\s+/).filter(Boolean)
  const letters =
    parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0].slice(0, 2)
  return letters.toUpperCase()
}

export function Avatar({ user, className = 'h-10 w-10 text-sm' }: { user: User; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary to-primary-bright font-bold text-primary-foreground ${className}`}
    >
      {getInitials(user)}
    </span>
  )
}

export function UserMenu({
  user,
  isAdmin,
  onSignOut,
}: {
  user: User
  isAdmin: boolean
  onSignOut: () => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const itemClass =
    'flex w-full items-center rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition hover:bg-surface-soft hover:text-primary focus-visible:outline-2 focus-visible:outline-primary'

  return (
    <div ref={ref} className="relative hidden sm:block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Menu du compte"
        className="inline-flex items-center gap-2 rounded-full border border-border bg-surface py-1 pr-3 pl-1 transition hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <Avatar user={user} className="h-8 w-8 text-xs" />
        <span className="hidden max-w-28 truncate text-sm font-semibold text-foreground xl:inline">
          {getDisplayName(user)}
        </span>
        <svg
          viewBox="0 0 24 24"
          className={`h-4 w-4 text-muted transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 z-40 mt-2 w-64 origin-top-right rounded-2xl border border-border bg-surface p-2 shadow-xl shadow-primary/10"
          >
            <div className="flex items-center gap-3 border-b border-border px-3 pt-2 pb-3">
              <Avatar user={user} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {getDisplayName(user)}
                </p>
                <p className="truncate text-xs text-muted">{user.email}</p>
                {isAdmin && (
                  <span className="mt-1 inline-block rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-accent-foreground">
                    Administrateur
                  </span>
                )}
              </div>
            </div>
            <div className="pt-2">
              <Link href="/commandes" role="menuitem" onClick={() => setOpen(false)} className={itemClass}>
                Mes commandes
              </Link>
              {isAdmin && (
                <Link href="/admin" role="menuitem" onClick={() => setOpen(false)} className={itemClass}>
                  Administration
                </Link>
              )}
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false)
                  onSignOut()
                }}
                className={`${itemClass} text-rose-600 hover:text-rose-700`}
              >
                Déconnexion
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
