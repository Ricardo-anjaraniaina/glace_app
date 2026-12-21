import Image from 'next/image'
import { BRAND_LABEL } from '@/lib/data/showcase'
import { Reveal } from './Motion'

export function BrandStory() {
  return (
    <section
      id="notre-histoire"
      className="mx-auto max-w-6xl scroll-mt-20 overflow-x-clip px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Étiquette de conditionnement d'origine, dans son contexte */}
        <Reveal x={-30} y={0} className="lg:col-span-6">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -rotate-2 rounded-[2.25rem] bg-accent/30"
            />
            <div className="relative rotate-1 overflow-hidden rounded-4xl border border-border bg-surface p-5 shadow-xl shadow-primary/10 transition duration-500 hover:rotate-0 sm:p-7">
              <Image
                src={BRAND_LABEL.src}
                alt={BRAND_LABEL.alt}
                width={BRAND_LABEL.width}
                height={BRAND_LABEL.height}
                sizes="(min-width: 1024px) 540px, 90vw"
                className="h-auto w-full rounded-2xl object-contain"
              />
            </div>
          </div>
        </Reveal>

        <Reveal x={30} y={0} delay={0.1} className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            Notre histoire
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-semibold text-foreground sm:text-5xl">
            L&apos;univers <span className="text-primary italic">R&amp;H GLACE</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            R&amp;H GLACE vous invite à découvrir le plaisir glacé à travers une
            sélection de saveurs inspirées du Menabe.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                Signature
              </p>
              <p className="font-editorial mt-1.5 text-lg font-semibold text-foreground">
                Saveurs de Menabe
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                Promesse
              </p>
              <p className="font-editorial mt-1.5 text-lg font-semibold text-foreground">
                Le plaisir glacé à tout moment !
              </p>
            </div>
          </div>

          <div className="mt-8">
            <a
              href="#nos-glaces"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-primary-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Découvrir nos glaces
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
