import Image from 'next/image'
import { BRAND_LABEL } from '@/lib/data/showcase'

export function BrandLabelSection() {
  return (
    <section
      id="marque"
      className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
    >
      <div className="grid items-center gap-8 rounded-[2rem] border border-border bg-surface p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-border bg-background p-4">
            <Image
              src={BRAND_LABEL.src}
              alt={BRAND_LABEL.alt}
              width={BRAND_LABEL.width}
              height={BRAND_LABEL.height}
              className="h-auto w-full rounded-xl object-contain"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <span className="inline-block rounded-full bg-accent/25 px-3.5 py-1 text-xs font-bold text-foreground">
            Identité de marque
          </span>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
            R&amp;H GLACE — Saveurs de Menabe
          </h2>
          <p className="mt-3 text-lg font-semibold text-foreground">
            « Le plaisir glacé à tout moment ! »
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Retrouvez l&apos;étiquette d&apos;origine R&amp;H GLACE sur nos
            barquettes, symbole d&apos;une gourmandise simple et authentique
            autour des saveurs Vanille, Coco et Baobab.
          </p>

          <div className="mt-7">
            <a
              href="#nos-glaces"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Voir toutes nos glaces
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
