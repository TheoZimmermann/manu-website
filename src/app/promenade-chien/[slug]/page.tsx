import { ButtonLink } from '@/components/elements/button'
import { Container } from '@/components/elements/container'
import { WhatsAppIcon } from '@/components/icons/social/whatsapp-icon'
import { getZoneSlugs, loadSite, loadZonePage, waUrl } from '@/lib/content'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

const ZONE_LABELS: Record<string, string> = {
  crissier: 'Crissier',
  renens: 'Renens',
  'lausanne-ouest': 'Lausanne-Ouest',
}

export function generateStaticParams() {
  return getZoneSlugs().map((slug) => ({ slug }))
}

// Export statique : seuls les slugs ci-dessus génèrent une page.
export const dynamicParams = false

type Params = Promise<{ slug: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const zone = loadZonePage(slug)
  if (!zone) return {}
  return {
    title: zone.title,
    description: zone.description,
    alternates: { canonical: `/promenade-chien/${slug}/` },
  }
}

export default async function ZonePage({ params }: { params: Params }) {
  const { slug } = await params
  const zone = loadZonePage(slug)
  if (!zone) notFound()

  const { whatsapp } = loadSite()
  const otherZones = getZoneSlugs().filter((s) => s !== slug)

  return (
    <section className="bg-surface-50 pt-28 pb-16 sm:pt-36 sm:pb-24">
      <Container className="flex flex-col gap-10 sm:gap-14">
        <div className="flex flex-col gap-4">
          <p className="font-accent-bold text-lg/7 text-secondary-500">{zone.eyebrow}</p>
          <h1 className="max-w-[26ch] font-accent text-3xl text-balance text-primary-800 sm:text-4xl">
            {zone.h1}
          </h1>
          <p className="max-w-[56ch] text-base/7 text-pretty text-surface-700">{zone.intro}</p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
          <div className="flex flex-col gap-4">
            <h2 className="font-accent text-xl text-primary-800">Communes desservies</h2>
            <ul role="list" className="flex flex-wrap gap-2">
              {zone.communes.map((commune) => (
                <li
                  key={commune}
                  className="rounded-full bg-primary-50 px-3 py-1 text-sm/6 text-primary-800 outline-1 -outline-offset-1 outline-primary-100"
                >
                  {commune}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="font-accent text-xl text-secondary-700">Lieux de promenade</h2>
            <ul role="list" className="flex flex-wrap gap-2">
              {zone.walkPlaces.map((place) => (
                <li
                  key={place}
                  className="rounded-full bg-secondary-50 px-3 py-1 text-sm/6 text-secondary-700 outline-1 -outline-offset-1 outline-secondary-100"
                >
                  {place}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="flex max-w-[74ch] flex-col gap-4 text-base/7 text-pretty text-surface-700 [&>p]:m-0"
          dangerouslySetInnerHTML={{ __html: zone.bodyHtml }}
        />

        <div className="flex flex-col gap-4">
          <ButtonLink
            href={waUrl(whatsapp.number, 'Bonjour Manu, je suis intéressé(e) par les balades collectives.')}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-300"
          >
            <WhatsAppIcon className="size-4" />
            Réserver une balade dans la zone
          </ButtonLink>
          <p className="text-sm/6 text-surface-600">
            Première rencontre offerte et sans engagement, à un endroit proche de votre domicile.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="font-accent text-xl text-primary-800">Autres zones desservies</h2>
          <ul role="list" className="flex flex-wrap gap-2">
            {otherZones.map((other) => (
              <li key={other}>
                <Link
                  href={`/promenade-chien/${other}/`}
                  className="rounded-full bg-white px-4 py-1.5 text-sm/6 text-primary-800 outline-1 -outline-offset-1 outline-surface-300 transition hover:bg-primary-50"
                >
                  {ZONE_LABELS[other]}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/#a-propos"
                className="rounded-full bg-white px-4 py-1.5 text-sm/6 text-primary-800 outline-1 -outline-offset-1 outline-surface-300 transition hover:bg-primary-50"
              >
                Voir toute la zone desservie
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  )
}
