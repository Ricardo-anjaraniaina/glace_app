import { createServerClient } from '@supabase/ssr'
import { io } from 'next/cache'
import { cookies } from 'next/headers'

export async function createClient() {
  const cookieStore = await cookies()

  // Supabase lit Date.now() pour vérifier l'expiration de la session : on sort
  // du prérendu avant, sinon Next signale une valeur instable.
  await io()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Appelé depuis un Server Component : l'écriture de cookies
            // est ignorée ici (elle est gérée par proxy.ts).
          }
        },
      },
    }
  )
}
