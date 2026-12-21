'use client'

import { Suspense, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

type AuthMode = 'login' | 'signup'

function ConnexionForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const rawNext = searchParams.get('next')
  // Redirection interne uniquement (évite //site-externe.com)
  const nextUrl =
    rawNext && rawNext.startsWith('/') && !rawNext.startsWith('//')
      ? rawNext
      : '/boutique'

  const supabase = useMemo(() => createClient(), [])
  const [mode, setMode] = useState<AuthMode>('login')
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setMessage(null)
    setLoading(true)

    try {
      if (mode === 'login') {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        })

        if (signInError) {
          setError(signInError.message)
          return
        }

        router.push(nextUrl)
        router.refresh()
      } else {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName.trim(),
              phone: phone.trim(),
            },
          },
        })

        if (signUpError) {
          setError(signUpError.message)
          return
        }

        if (data.session) {
          router.push(nextUrl)
          router.refresh()
        } else {
          setMessage(
            'Compte créé ! Vérifiez votre boîte mail pour confirmer votre adresse puis connectez-vous.'
          )
          setMode('login')
        }
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-md px-5 py-12 sm:py-16">
      <div className="rounded-[2rem] border border-border bg-surface p-7 shadow-sm sm:p-9">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
          R&amp;H GLACE
        </p>
        <h1 className="font-editorial mt-2 text-2xl font-bold text-foreground sm:text-3xl">
          {mode === 'login' ? 'Connexion' : 'Créer un compte'}
        </h1>
        <p className="mt-1.5 text-sm text-muted">
          {mode === 'login'
            ? 'Accédez à votre panier sauvegardé et suivez vos commandes.'
            : 'Inscrivez-vous pour commander vos glaces facilement.'}
        </p>

        {/* Onglets Connexion / Inscription */}
        <div className="mt-6 grid grid-cols-2 rounded-full border border-border bg-surface-soft p-1">
          <button
            type="button"
            onClick={() => {
              setMode('login')
              setError(null)
            }}
            className={`rounded-full py-2 text-sm font-semibold transition ${
              mode === 'login'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted hover:text-foreground'
            }`}
          >
            Se connecter
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup')
              setError(null)
            }}
            className={`rounded-full py-2 text-sm font-semibold transition ${
              mode === 'signup'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted hover:text-foreground'
            }`}
          >
            S&apos;inscrire
          </button>
        </div>

        {error && (
          <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}

        {message && (
          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === 'signup' && (
            <>
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-semibold text-foreground"
                >
                  Nom complet
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ex : Rakoto Jean"
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface-soft px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-foreground"
                >
                  Téléphone
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ex : 034 00 000 00"
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface-soft px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-primary"
                />
              </div>
            </>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-foreground"
            >
              Adresse e-mail
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@exemple.com"
              className="mt-1.5 w-full rounded-xl border border-border bg-surface-soft px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-primary"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-foreground"
            >
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 caractères"
              className="mt-1.5 w-full rounded-xl border border-border bg-surface-soft px-3.5 py-2.5 text-sm text-foreground outline-none transition focus:border-primary"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-bright disabled:opacity-60"
          >
            {loading
              ? 'Chargement...'
              : mode === 'login'
                ? 'Se connecter'
                : 'Créer mon compte'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/boutique"
            className="text-xs font-semibold text-primary hover:underline"
          >
            ← Retour à la boutique
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function ConnexionPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-md px-5 py-14">
          <div className="h-96 animate-pulse rounded-[2rem] border border-border bg-surface" />
        </div>
      }
    >
      <ConnexionForm />
    </Suspense>
  )
}
