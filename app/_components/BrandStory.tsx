import Image from 'next/image'
import { BRAND_LABEL } from '@/lib/data/showcase'

export function BrandStory() {
  return (
    <section
      id="notre-histoire"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Colonne gauche : étiquette de conditionnement d'origine dans son contexte */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[2rem] border border-border bg-surface p-5 shadow-sm sm:p-7">
            <Image
              src={BRAND_LABEL.src}
              alt={BRAND_LABEL.alt}
              width={BRAND_LABEL.width}
              height={BRAND_LABEL.height}
              className="h-auto w-full rounded-2xl object-contain"
            />
          </div>
        </div>

        {/* Colonne droite : histoire de la marque */}
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            Notre histoire
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            L&apos;univers R&amp;H GLACE
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            R&amp;H GLACE vous invite à découvrir le plaisir glacé à travers une
            sélection de saveurs inspirées du Menabe.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                Signature
              </p>
              <p className="font-editorial mt-1.5 text-lg font-bold text-foreground">
                Saveurs de Menabe
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                Promesse
              </p>
              <p className="font-editorial mt-1.5 text-lg font-bold text-foreground">
                Le plaisir glacé à tout moment !
              </p>
            </div>
          </div>

          <div className="mt-8">
            <a
              href="#nos-glaces"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Découvrir nos glaces
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
