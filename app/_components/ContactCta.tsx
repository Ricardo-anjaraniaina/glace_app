import Image from 'next/image'
import { HERO_FEATURED_IMAGE } from '@/lib/data/showcase'

export function ContactCta() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-5 pt-6 pb-16 sm:px-8 sm:pb-20"
    >
      <div className="relative overflow-hidden rounded-[2rem] bg-primary px-7 py-10 text-primary-foreground shadow-md sm:px-12 sm:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-accent px-3.5 py-1 text-xs font-bold text-accent-foreground">
              Saveurs de Menabe
            </span>
            <h2 className="font-editorial mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Une envie de fraîcheur ?
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-blue-100">
              Découvrez nos glaces et explorez les barquettes, cornets et
              esquimaux R&amp;H GLACE.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="#nos-glaces"
                className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-accent-foreground shadow-sm transition hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Découvrir nos glaces
              </a>
              <a
                href="#nos-saveurs"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Voir nos saveurs
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center lg:col-span-5">
            <div className="w-full max-w-xs rounded-3xl bg-white/10 p-4">
              <Image
                src={HERO_FEATURED_IMAGE.src}
                alt={HERO_FEATURED_IMAGE.alt}
                width={HERO_FEATURED_IMAGE.width}
                height={HERO_FEATURED_IMAGE.height}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
