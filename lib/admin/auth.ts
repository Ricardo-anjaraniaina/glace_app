import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

type ServerClient = Awaited<ReturnType<typeof createClient>>

/** Pour les pages : redirige si l'utilisateur n'est pas admin. */
export async function requireAdminPage(
  next: string
): Promise<{ supabase: ServerClient; userId: string }> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect(`/connexion?next=${encodeURIComponent(next)}`)

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle()

  if (profile?.role !== 'admin') {
    // Aide au diagnostic (visible dans le terminal ou les logs Vercel)
    console.warn(
      '[admin] accès refusé ' +
        JSON.stringify({
          userId: user.id,
          role: profile?.role ?? null,
          profileFound: Boolean(profile),
          error: error?.message ?? null,
        })
    )
    redirect('/')
  }

  return { supabase, userId: user.id }
}

/** Pour les actions serveur : renvoie une erreur au lieu de rediriger. */
export async function requireAdminAction(): Promise<
  | { ok: true; supabase: ServerClient; userId: string }
  | { ok: false; error: string }
> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { ok: false, error: 'Connexion requise.' }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle()

  if (profile?.role !== 'admin') {
    return { ok: false, error: 'Accès réservé aux administrateurs.' }
  }

  return { ok: true, supabase, userId: user.id }
}
