import Image from 'next/image'
import Link from 'next/link'
import { HERO_FEATURED_IMAGE } from '@/lib/data/showcase'
import { Reveal } from './Motion'

export function ContactCta() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-6 pb-20 sm:px-8 sm:pb-28"
    >
      <Reveal
        y={40}
        className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-primary to-[#0B2F63] px-7 py-12 text-primary-foreground shadow-2xl shadow-primary/30 sm:px-12 sm:py-16"
      >
        {/* Décors : lueurs et cercles concentriques */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -right-16 h-80 w-80 rounded-full bg-primary-bright/40 blur-3xl" />
          <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute top-1/2 right-[-6rem] h-[28rem] w-[28rem] -translate-y-1/2 rounded-full border border-white/10" />
          <div className="absolute top-1/2 right-[-3rem] h-[20rem] w-[20rem] -translate-y-1/2 rounded-full border border-white/10" />
        </div>

        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-accent px-3.5 py-1 text-xs font-bold text-accent-foreground">
              Saveurs de Menabe
            </span>
            <h2 className="font-editorial mt-5 text-3xl font-semibold sm:text-5xl">
              Une envie de <span className="text-accent italic">fraîcheur</span> ?
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-blue-100">
              Découvrez nos glaces et commandez vos barquettes, esquimaux et
              yaourts à boire directement dans notre boutique.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/boutique"
                className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-accent-foreground shadow-lg transition hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Aller à la boutique
              </Link>
              <Link
                href="/panier"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Voir mon panier
              </Link>
            </div>
          </div>

          <div className="flex items-center justify-center lg:col-span-5">
            <div className="w-full max-w-xs rounded-3xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur transition duration-500 hover:-rotate-2 hover:scale-105">
              <Image
                src={HERO_FEATURED_IMAGE.src}
                alt={HERO_FEATURED_IMAGE.alt}
                width={HERO_FEATURED_IMAGE.width}
                height={HERO_FEATURED_IMAGE.height}
                sizes="320px"
                className="h-auto w-full object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
