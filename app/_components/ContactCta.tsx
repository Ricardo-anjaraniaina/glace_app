import Image from 'next/image'
import Link from 'next/link'
import { FiPhone } from 'react-icons/fi'
import { CONTACT } from '@/lib/data/showcase'
import { Reveal } from './Motion'

export function ContactCta() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-6 pb-20 sm:px-8 sm:pb-28"
    >
      <Reveal
        y={40}
        className="grid overflow-hidden rounded-[2rem] bg-primary text-primary-foreground lg:grid-cols-2"
      >
        <Image
          src={CONTACT.image.src}
          alt={CONTACT.image.alt}
          width={CONTACT.image.width}
          height={CONTACT.image.height}
          sizes="(min-width: 1152px) 544px, (min-width: 1024px) 50vw, 100vw"
          className="h-auto w-full lg:h-full lg:object-cover"
        />

        <div className="flex flex-col justify-center px-6 py-10 sm:px-12 sm:py-14">
          <h2 className="font-editorial text-4xl leading-[1.05] font-semibold text-balance sm:text-5xl">
            Une envie de glace&nbsp;? Appelez-nous.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-blue-100">
            Pour une commande ou une question, {CONTACT.name} vous répond directement.
          </p>

          <div className="mt-9 border-t border-white/25 pt-7">
            <p className="font-editorial text-2xl font-semibold">{CONTACT.name}</p>
            <p className="text-sm text-blue-100">{CONTACT.role}</p>
            <p className="mt-3 text-[1.65rem] font-extrabold tracking-tight whitespace-nowrap text-accent sm:text-4xl">
              {CONTACT.phone}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={CONTACT.phoneHref}
              aria-label={`Appeler ${CONTACT.name} au ${CONTACT.phone}`}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-accent px-7 text-base font-bold text-accent-foreground transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex-none"
            >
              <FiPhone aria-hidden="true" className="h-[18px] w-[18px]" />
              Appeler
            </a>
            <Link
              href="/boutique"
              className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full px-6 text-base font-semibold whitespace-nowrap text-white ring-1 ring-white/50 transition ring-inset hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex-none"
            >
              Voir la boutique
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
