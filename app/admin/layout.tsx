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
    <div className="min-h-screen lg:flex">
      <AdminNav />
      <div className="mx-auto w-full max-w-6xl min-w-0 px-5 py-8 sm:px-8 lg:py-10">
        <Suspense
          fallback={
            <div className="h-64 animate-pulse rounded-3xl border border-border bg-surface" />
          }
        >
          <AdminGate>{children}</AdminGate>
        </Suspense>
      </div>
    </div>
  )
}
