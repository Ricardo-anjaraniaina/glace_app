import { Suspense } from 'react'
import { requireAdminPage } from '@/lib/admin/auth'
import { AdminNav } from './_components/AdminNav'

export const metadata = {
  title: 'Administration — R&H GLACE',
  robots: { index: false, follow: false },
}

async function AdminGate({ children }: { children: React.ReactNode }) {
  await requireAdminPage('/admin')
  return <>{children}</>
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
          Administration
        </p>
        <h1 className="font-editorial mt-1 text-3xl font-semibold text-foreground sm:text-4xl">
          Espace gestion
        </h1>
      </div>
      <AdminNav />
      <Suspense
        fallback={
          <div className="mt-8 h-64 animate-pulse rounded-3xl border border-border bg-surface" />
        }
      >
        <AdminGate>{children}</AdminGate>
      </Suspense>
    </div>
  )
}
