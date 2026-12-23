import { Blob } from '@/components/elements/blob'
import { ButtonLink } from '@/components/elements/button'
import { Container } from '@/components/elements/container'
import { ArrowNarrowRightIcon } from '@/components/icons/arrow-narrow-right-icon'
import { WhatsAppIcon } from '@/components/icons/social/whatsapp-icon'
import { loadFaqPage, loadSite, waUrl } from '@/lib/content'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Questions fréquentes (FAQ)',
  description:
    'Réponses aux questions fréquentes sur les promenades en forêt en petits groupes (3 à 5 chiens) et la garde familiale sans box à Crissier, près de Lausanne. Première rencontre offerte.',
  alternates: { canonical: '/faq/' },
}

export default function FaqPage() {
  const faq = loadFaqPage()
  const { whatsapp } = loadSite()

  return (
    <section className="bg-surface-50 pt-28 pb-16 sm:pt-36 sm:pb-24">
      <Container className="flex flex-col gap-10 sm:gap-14">
        <div className="flex flex-col gap-4">
          <p className="font-accent-bold text-lg/7 text-secondary-500">{faq.eyebrow}</p>
          <h1 className="max-w-[26ch] font-accent text-3xl text-balance text-primary-800 sm:text-4xl">
            {faq.heading}
          </h1>
          <p className="max-w-[56ch] text-base/7 text-pretty text-surface-700">{faq.intro}</p>
        </div>

        {/* Accordéons natifs <details>/<summary> : le contenu reste dans le HTML
            prérendu (lu par les moteurs), sans JavaScript. */}
        <div className="flex flex-col gap-3">
          {faq.items.map((item, index) => (
            <details
              key={item.question}
              open={index === 0}
              className="group rounded-3xl bg-white shadow-sm ring-1 ring-primary-950/5 hover:shadow-md open:shadow-md"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-3xl px-5 py-5 sm:px-7">
                <span className="font-accent text-lg text-balance text-primary-800">{item.question}</span>
                <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary-100 text-secondary-700 transition-transform duration-300 group-open:rotate-45">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
                    <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <div className="px-5 pb-6 text-base/7 text-pretty text-surface-700 sm:px-7 sm:pb-7">
                {item.answer}
                {item.links && (
                  <p className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="text-sm/6 text-surface-600">Voir la page :</span>
                    {item.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="group/link flex items-center gap-1.5 rounded-full bg-surface-50 py-1.5 pr-3.5 pl-4 text-sm/6 text-primary-800 outline-1 -outline-offset-1 outline-surface-300 transition hover:bg-primary-50 hover:text-primary-600"
                      >
                        {link.label}
                        <ArrowNarrowRightIcon className="text-secondary-600 transition-transform duration-300 group-hover/link:translate-x-0.5" />
                      </Link>
                    ))}
                  </p>
                )}
              </div>
            </details>
          ))}
        </div>

        <div className="relative overflow-clip rounded-3xl bg-primary-600 px-6 py-10 sm:px-10 sm:py-12">
          <Blob className="absolute -top-20 -right-14 size-56 rotate-12 text-white/10" />
          <div className="relative flex flex-col items-start gap-4">
            <h2 className="font-accent text-2xl text-white">Une autre question ?</h2>
            <p className="max-w-[52ch] text-base/7 text-pretty text-primary-100">
              Manu vous répond directement et se déplace pour une première rencontre offerte, près de chez
              vous.
            </p>
            <ButtonLink
              color="light"
              href={waUrl(whatsapp.number, 'Bonjour Manu, j’ai une question pour mon chien.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-300"
            >
              <WhatsAppIcon className="size-4" />
              Poser la question sur WhatsApp
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
