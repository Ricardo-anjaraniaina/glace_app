'use client'

import { Suspense, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { HERO_FEATURED_IMAGE } from '@/lib/data/showcase'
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
  const [showPassword, setShowPassword] = useState(false)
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
            // Le lien de confirmation ramène sur le site d'où vient l'inscription
            // (localhost en local, le site en ligne en production).
            // Cette adresse doit figurer dans « Redirect URLs » sur Supabase.
            emailRedirectTo: `${window.location.origin}/connexion`,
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

  const switchMode = (next: AuthMode) => {
    setMode(next)
    setError(null)
  }

  return (
    <div className="mx-auto grid w-full max-w-md gap-0 px-4 py-6 sm:px-5 sm:py-12 lg:max-w-5xl lg:grid-cols-2 lg:py-16">
      {/* Panneau visuel (desktop) */}
      <motion.aside
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative hidden overflow-hidden rounded-l-4xl bg-linear-to-br from-primary via-primary to-[#0B2F63] p-10 text-primary-foreground lg:flex lg:flex-col lg:justify-between"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-primary-bright/40 blur-3xl" />
          <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
          <div className="absolute top-1/2 -right-24 h-80 w-80 -translate-y-1/2 rounded-full border border-white/10" />
        </div>

        <div className="relative">
          <span className="inline-block rounded-full bg-accent px-3.5 py-1 text-xs font-bold text-accent-foreground">
            Saveurs de Menabe
          </span>
          <h2 className="font-editorial mt-5 text-4xl leading-tight font-semibold">
            Le plaisir glacé <span className="text-accent italic">à tout moment !</span>
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-blue-100">
            Connectez-vous pour retrouver votre panier et suivre vos commandes R&amp;H GLACE.
          </p>
        </div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative mx-auto mt-8 w-full max-w-xs"
        >
          <Image
            src={HERO_FEATURED_IMAGE.src}
            alt={HERO_FEATURED_IMAGE.alt}
            width={HERO_FEATURED_IMAGE.width}
            height={HERO_FEATURED_IMAGE.height}
            sizes="320px"
            className="h-auto w-full object-contain drop-shadow-2xl"
          />
        </motion.div>
      </motion.aside>

      {/* Formulaire */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="min-w-0 rounded-3xl border border-border bg-surface p-5 shadow-xl shadow-primary/10 sm:rounded-[2rem] sm:p-8 lg:flex lg:flex-col lg:justify-center lg:rounded-l-none lg:rounded-r-[2rem] lg:p-10"
      >
        <p className="font-brand text-2xl leading-none sm:text-3xl text-primary">R&amp;H GLACE</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <h1 className="font-editorial mt-4 text-2xl font-semibold text-foreground sm:mt-5 sm:text-4xl">
              {mode === 'login' ? 'Bon retour !' : 'Créer un compte'}
            </h1>
            <p className="mt-2 text-sm text-muted">
              {mode === 'login'
                ? 'Accédez à votre panier sauvegardé et suivez vos commandes.'
                : 'Inscrivez-vous pour commander vos glaces facilement.'}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Onglets Connexion / Inscription */}
        <LayoutGroup id="auth-tabs">
          <div
            role="tablist"
            aria-label="Choisir entre connexion et inscription"
            className="mt-6 grid grid-cols-2 rounded-full border border-border bg-surface-soft p-1"
          >
            {(
              [
                ['login', 'Se connecter'],
                ['signup', "S'inscrire"],
              ] as const
            ).map(([value, label]) => {
              const active = mode === value
              return (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchMode(value)}
                  className={`relative rounded-full py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    active ? 'text-primary-foreground' : 'text-muted hover:text-foreground'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="auth-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary/30"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              )
            })}
          </div>
        </LayoutGroup>

        <AnimatePresence>
          {error && (
            <motion.div
              role="alert"
              initial={{ opacity: 0, height: 0, x: 0 }}
              animate={{ opacity: 1, height: 'auto', x: [0, -6, 6, -4, 4, 0] }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-5 overflow-hidden rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm break-words text-rose-700"
            >
              {error}
            </motion.div>
          )}
          {message && (
            <motion.div
              role="status"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-5 overflow-hidden rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm break-words text-emerald-700"
            >
              {message}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <AnimatePresence initial={false}>
            {mode === 'signup' && (
              <motion.div
                key="signup-fields"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4 overflow-hidden px-1 -mx-1"
              >
                <div>
                  <label htmlFor="fullName" className="block text-sm font-semibold text-foreground">
                    Nom complet
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex : Rakoto Jean"
                    className="mt-1.5 w-full rounded-xl border border-border bg-surface-soft px-4 py-3 text-base text-foreground outline-none sm:text-sm transition placeholder:text-muted/60 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-foreground">
                    Téléphone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ex : 034 00 000 00"
                    className="mt-1.5 w-full rounded-xl border border-border bg-surface-soft px-4 py-3 text-base text-foreground outline-none sm:text-sm transition placeholder:text-muted/60 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-foreground">
              Adresse e-mail
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@exemple.com"
              className="mt-1.5 w-full rounded-xl border border-border bg-surface-soft px-4 py-3 text-base text-foreground outline-none sm:text-sm transition placeholder:text-muted/60 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-foreground">
              Mot de passe
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 caractères"
                className="mt-1.5 w-full rounded-xl border border-border bg-surface-soft px-4 py-3 text-base text-foreground outline-none sm:text-sm transition placeholder:text-muted/60 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 pr-20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-pressed={showPassword}
                className="absolute top-1/2 right-3 mt-0.5 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-semibold text-primary transition hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-primary"
              >
                {showPassword ? 'Masquer' : 'Afficher'}
              </button>
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={loading ? undefined : { y: -2 }}
            whileTap={loading ? undefined : { scale: 0.98 }}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-colors hover:bg-primary-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-70"
          >
            {loading && (
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
              />
            )}
            {loading
              ? 'Chargement...'
              : mode === 'login'
                ? 'Se connecter'
                : 'Créer mon compte'}
          </motion.button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/boutique"
            className="text-xs font-semibold text-primary transition hover:text-primary-bright hover:underline"
          >
            ← Retour à la boutique
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default function ConnexionPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-md px-4 py-8 sm:px-5 sm:py-14">
          <div className="h-96 animate-pulse rounded-3xl border border-border bg-surface" />
        </div>
      }
    >
      <ConnexionForm />
    </Suspense>
  )
}
