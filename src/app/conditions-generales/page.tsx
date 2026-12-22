import { Container } from '@/components/elements/container'
import { loadCgs } from '@/lib/content'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Conditions générales de service (CGS)',
  description:
    'Conditions générales de service de Manu & Dogs : admissions, santé et comportement, transport, responsabilités, tarifs, annulations et droit applicable.',
  alternates: { canonical: '/conditions-generales/' },
}

export default function CgsPage() {
  const cgs = loadCgs()

  return (
    <section className="pt-28 pb-16 sm:pt-36 sm:pb-24">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <p className="font-accent-bold text-lg/7 text-secondary-500">{cgs.eyebrow}</p>
          <h1 className="max-w-[26ch] font-accent text-3xl text-balance text-primary-800 sm:text-4xl">
            {cgs.heading}
          </h1>
          <p className="max-w-[56ch] text-base/7 text-pretty text-surface-700">{cgs.intro}</p>
        </div>

        {/* Corps markdown rendu à la construction — styles appliqués en arbitraires
            car les balises proviennent du HTML généré. */}
        <div
          className="flex max-w-[80ch] flex-col gap-5 [&_h2]:mt-6 [&_h2]:font-accent [&_h2]:text-xl [&_h2]:text-primary-800 [&_li]:text-base/7 [&_li]:text-pretty [&_li]:text-surface-700 [&_p]:m-0 [&_p]:text-base/7 [&_p]:text-pretty [&_p]:text-surface-700 [&_strong]:font-semibold [&_strong]:text-surface-900 [&_ul]:m-0 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_>*]:m-0"
          dangerouslySetInnerHTML={{ __html: cgs.bodyHtml }}
        />
      </Container>
    </section>
  )
}
