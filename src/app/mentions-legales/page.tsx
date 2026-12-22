import { Container } from '@/components/elements/container'
import { loadMentionsLegales } from '@/lib/content'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mentions légales',
  description:
    'Mentions légales du site Manu & Dogs : responsable du site, contact, hébergement et confidentialité.',
  alternates: { canonical: '/mentions-legales/' },
}

export default function MentionsLegalesPage() {
  const page = loadMentionsLegales()

  return (
    <section className="pt-28 pb-16 sm:pt-36 sm:pb-24">
      <Container className="flex flex-col gap-10 sm:gap-14">
        <div className="flex flex-col gap-4">
          <p className="font-accent-bold text-lg/7 text-secondary-500">{page.eyebrow}</p>
          <h1 className="max-w-[26ch] font-accent text-3xl text-balance text-primary-800 sm:text-4xl">
            {page.heading}
          </h1>
        </div>

        <dl className="flex max-w-[74ch] flex-col gap-8">
          {page.sections.map((section) => (
            <div key={section.title} className="flex flex-col gap-2">
              <dt className="font-accent text-xl text-primary-800">{section.title}</dt>
              <dd className="text-base/7 text-pretty text-surface-700">{section.body}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
