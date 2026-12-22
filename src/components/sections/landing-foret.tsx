import Image from 'next/image'

import { Blob } from '@/components/elements/blob'
import { ButtonLink, PlainButtonLink } from '@/components/elements/button'
import { Container } from '@/components/elements/container'
import { ArrowNarrowRightIcon } from '@/components/icons/arrow-narrow-right-icon'
import { CheckmarkIcon } from '@/components/icons/checkmark-icon'
import { MailIcon } from '@/components/icons/mail-icon'
import { MoonIcon } from '@/components/icons/moon-icon'
import { PawIcon } from '@/components/icons/paw-icon'
import { InstagramIcon } from '@/components/icons/social/instagram-icon'
import { WhatsAppIcon } from '@/components/icons/social/whatsapp-icon'
import { SunIcon } from '@/components/icons/sun-icon'
import { DogSlider } from '@/components/sections/dog-slider'
import {
  loadAbout,
  loadBloown,
  loadContact,
  loadGarde,
  loadHero,
  loadPromenades,
  loadReguliers,
  loadSite,
  loadTarifs,
  loadZone,
  type AboutContent,
  type BloownContent,
  type ContactContent,
  type GardeContent,
  type HeroContent,
  type PromenadesContent,
  type ReguliersContent,
  type TarifsContent,
  type ZoneContent,
} from '@/lib/content'

const BLOB_PATH_D =
  'M50.7363 15.6518C-26.0417 49.1778 -10.4837 143.427 62.5693 184.441C139.016 227.361 193.552 195.674 224.542 113.663C262.69 12.7048 141.488 -23.9762 50.7363 15.6518Z'

function WalkPoints({
  points,
  checkClassName,
  className,
}: {
  points: string[]
  checkClassName: string
  className?: string
}) {
  return (
    <ul role="list" className={`flex flex-col gap-2.5 text-base/7 ${className ?? ''}`}>
      {points.map((point) => (
        <li key={point} className="flex items-start gap-2.5">
          <CheckmarkIcon className={`mt-1.5 size-4 shrink-0 ${checkClassName}`} />
          {point}
        </li>
      ))}
    </ul>
  )
}

function HeroSection({ hero }: { hero: HeroContent }) {
  return (
    <section
      id="hero"
      className="relative overflow-clip bg-secondary-50 pt-28 pb-16 text-surface-900 sm:pt-36 sm:pb-24"
    >
      <Blob className="absolute -top-24 -left-40 size-[36rem] -rotate-12 text-secondary-200/50" />

      <Container className="relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <p className="font-accent-bold text-lg/7 text-secondary-600">{hero.eyebrow}</p>

          <h1 className="max-w-[30ch] font-accent text-xl text-balance text-primary-800 sm:text-2xl">{hero.h1}</h1>

          {/* Slogan visuel — même mise en forme que l'ancien H1 */}
          <p className="max-w-[18ch] font-accent text-4xl text-balance text-primary-800 sm:text-6xl">
            {hero.title} <span className="text-secondary-500">{hero.highlight}</span>
          </p>

          <p className="max-w-[48ch] text-lg/8 text-pretty text-surface-700">{hero.intro}</p>

          <div className="flex flex-wrap items-center gap-4">
            <ButtonLink
              href={hero.ctaPrimary.href}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-300"
            >
              <WhatsAppIcon className="size-4" />
              {hero.ctaPrimary.label}
            </ButtonLink>
            <PlainButtonLink href={hero.ctaSecondary.href} size="lg" color="primary">
              {hero.ctaSecondary.label} <ArrowNarrowRightIcon />
            </PlainButtonLink>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative ml-auto aspect-4/5 w-full max-w-md rotate-2 overflow-hidden rounded-[2rem] outline-1 -outline-offset-1 outline-black/5 lg:max-w-none">
            <Image
              src={hero.photo.src}
              alt={hero.photo.alt}
              width={896}
              height={1120}
              sizes="(max-width: 1024px) 100vw, 50vw"
              preload
              fetchPriority="high"
              className="size-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -left-3 w-52 -rotate-3 overflow-hidden rounded-xl shadow-xl outline-4 outline-white sm:-left-8 sm:w-72">
            <Image
              src={hero.photoSecondary.src}
              alt={hero.photoSecondary.alt}
              width={800}
              height={450}
              className="aspect-16/10 w-full object-cover"
            />
          </div>
          <p className="absolute -top-5 -right-1 rotate-6 rounded-full bg-primary-600 px-4 py-2 font-accent-bold text-sm text-white shadow-lg">
            {hero.badge}
          </p>
        </div>
      </Container>
    </section>
  )
}

function AboutSection({ about }: { about: AboutContent }) {
  return (
    <section id="a-propos" className="bg-surface-50 py-16 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5">
          <Blob className="absolute -right-8 -bottom-10 size-56 rotate-12 text-secondary-300/60" />
          <Image
            src={about.photo.src}
            alt={about.photo.alt}
            width={1200}
            height={1600}
            className="relative aspect-4/5 w-full rounded-xl object-cover outline-1 -outline-offset-1 outline-black/5"
          />
        </div>

        <div className="flex flex-col gap-8 lg:col-span-7">
          <div className="flex flex-col gap-4">
            <p className="font-accent-bold text-lg/7 text-secondary-500">{about.eyebrow}</p>
            <h2 className="max-w-[30ch] font-accent text-3xl text-balance text-primary-800 sm:text-4xl">
              {about.heading}
            </h2>
          </div>

          <div
            className="flex flex-col gap-4 text-base/7 text-pretty text-surface-700 [&>p]:m-0"
            dangerouslySetInnerHTML={{ __html: about.bodyHtml }}
          />

          <dl className="grid gap-4 sm:grid-cols-3">
            {about.stats.map((stat, index) => (
              <div
                key={stat.value}
                className={`relative flex flex-col gap-1.5 overflow-hidden rounded-2xl p-5 ${
                  index % 2 === 0 ? 'bg-primary-100' : 'bg-secondary-100'
                }`}
              >
                <Blob
                  aria-hidden="true"
                  className={`absolute -top-7 -right-5 size-20 text-primary-200 ${
                    index === 0 ? 'rotate-12' : index === 1 ? '-rotate-12 text-secondary-200' : 'rotate-45'
                  }`}
                />
                <dt
                  className={`relative font-accent text-2xl ${index % 2 === 0 ? 'text-primary-800' : 'text-secondary-700'}`}
                >
                  {stat.value}
                </dt>
                <dd className="relative text-sm/6 text-pretty text-surface-700">{stat.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  )
}

// — Section « Bloown », l'assistante de Manu —

function BloownSection({ bloown }: { bloown: BloownContent }) {
  return (
    <section id="bloown" className="overflow-clip bg-white py-16 sm:py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5">
          <Blob className="absolute -top-8 -left-10 size-48 rotate-12 text-secondary-200/60" />
          <div className="relative mx-auto w-full max-w-sm -rotate-2 rounded-3xl bg-white shadow-xl ring-1 ring-black/5">
            <div className="flex items-center justify-between gap-3 rounded-t-3xl bg-primary-600 px-5 py-3 text-white">
              <p className="font-accent text-sm">{bloown.card.header}</p>
              <p className="text-[10px] font-semibold tracking-wide text-secondary-300">{bloown.card.stamp}</p>
            </div>
            <div className="flex items-center gap-4 p-5">
              <div className="size-24 shrink-0 overflow-hidden rounded-2xl bg-secondary-100">
                <Image
                  src={bloown.photo.src}
                  alt={bloown.photo.alt}
                  width={768}
                  height={512}
                  className="size-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <p className="font-accent text-2xl text-primary-800">Bloown</p>
                <p className="text-sm font-semibold text-secondary-600">{bloown.card.role}</p>
                <p className="text-sm/6 text-surface-600">{bloown.card.mission}</p>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-3 border-t border-surface-100 px-5 py-4 text-sm/6">
              {bloown.card.fields.map((field) => (
                <div key={field.label}>
                  <dt className="text-xs font-semibold text-surface-500">{field.label}</dt>
                  <dd className="text-surface-800">{field.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="absolute right-2 -bottom-5 rotate-3 rounded-full bg-secondary-500 px-4 py-1.5 font-accent text-sm text-surface-950 shadow-lg">
            {bloown.card.seal}
          </p>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="flex flex-col gap-4">
            <p className="font-accent-bold text-lg/7 text-secondary-500">{bloown.eyebrow}</p>
            <h2 className="max-w-[24ch] font-accent text-3xl text-balance text-primary-800 sm:text-4xl">
              {bloown.heading}
            </h2>
            <p className="max-w-[56ch] text-base/7 text-pretty text-surface-700">{bloown.intro}</p>
          </div>
          <WalkPoints points={bloown.roles} checkClassName="text-secondary-400" className="text-surface-700" />
        </div>
      </Container>
    </section>
  )
}

// — En-tête « Promenades » — intro courte + horaires en pastilles (le H2
// porte les mots-clés SEO) —

function PromenadesSection({ promenades }: { promenades: PromenadesContent }) {
  const [collective, solo] = promenades.services
  return (
    <section id="promenades" className="relative overflow-clip bg-primary-600 py-16 text-white sm:py-24">
      <Blob className="absolute -bottom-72 -left-48 size-[56rem] -rotate-6 text-white/5" />
      <Container className="relative flex flex-col gap-12 sm:gap-16">
        <div className="flex flex-col gap-4">
          <p className="font-accent-bold text-lg/7 text-secondary-500">{promenades.eyebrow}</p>
          <h2 className="max-w-[24ch] font-accent text-3xl text-balance sm:text-4xl">{promenades.heading}</h2>
          <p className="max-w-[56ch] text-base/7 text-pretty text-primary-100">{promenades.intro}</p>
          <ul role="list" className="flex flex-wrap gap-2">
            {promenades.hoursChips.map((fact) => (
              <li key={fact} className="rounded-full bg-white/10 px-4 py-1.5 text-sm/6 text-white">
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-16 sm:gap-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="relative lg:col-span-6">
              <svg
                viewBox="-16 -16 264 236"
                role="img"
                aria-label={collective.photo.alt}
                className="w-full -rotate-3 drop-shadow-2xl"
              >
                <defs>
                  <clipPath id="blob-promenade-1">
                    <path d={BLOB_PATH_D} />
                  </clipPath>
                </defs>
                <path d={BLOB_PATH_D} fill="none" stroke="white" strokeWidth="10" strokeLinejoin="round" />
                <image
                  href={collective.photo.src}
                  width="232"
                  height="204"
                  preserveAspectRatio="xMidYMin slice"
                  clipPath="url(#blob-promenade-1)"
                />
              </svg>
              <span className="absolute top-14 left-6 -rotate-6 rounded-full bg-secondary-500 px-4 py-1.5 font-accent text-sm text-surface-950 shadow-lg">
                {collective.badges[0]}
              </span>
              <span className="absolute right-6 bottom-14 rotate-3 rounded-full bg-white px-4 py-1.5 font-accent text-sm text-primary-800 shadow-lg">
                {collective.badges[1]}
              </span>
            </div>
            <div className="flex flex-col gap-5 lg:col-span-6">
              <h3 className="font-accent text-3xl text-balance sm:text-4xl">{collective.title}</h3>
              <p className="font-accent text-xl text-secondary-300">{collective.price}</p>
              <p className="max-w-[46ch] text-base/7 text-pretty text-primary-100">{collective.description}</p>
              <WalkPoints points={collective.points} checkClassName="text-secondary-400" className="text-primary-100" />
              <ButtonLink
                href={collective.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start bg-white/10 text-white hover:bg-white/15 dark:bg-secondary-500 dark:text-surface-950 dark:hover:bg-secondary-400"
              >
                {collective.ctaLabel}
              </ButtonLink>
            </div>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-6">
              <h3 className="font-accent text-3xl text-balance sm:text-4xl">{solo.title}</h3>
              <p className="font-accent text-xl text-secondary-300">{solo.price}</p>
              <p className="max-w-[46ch] text-base/7 text-pretty text-primary-100">{solo.description}</p>
              <WalkPoints points={solo.points} checkClassName="text-secondary-400" className="text-primary-100" />
              <ButtonLink
                href={solo.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start bg-white/10 text-white hover:bg-white/15 dark:bg-secondary-500 dark:text-surface-950 dark:hover:bg-secondary-400"
              >
                {solo.ctaLabel}
              </ButtonLink>
            </div>
            <div className="relative lg:col-span-6">
              <svg
                viewBox="-16 -16 264 236"
                role="img"
                aria-label={solo.photo.alt}
                className="w-full rotate-2 drop-shadow-2xl"
              >
                <defs>
                  <clipPath id="blob-promenade-2">
                    <path d={BLOB_PATH_D} />
                  </clipPath>
                </defs>
                <path d={BLOB_PATH_D} fill="none" stroke="white" strokeWidth="10" strokeLinejoin="round" />
                <image
                  href={solo.photo.src}
                  width="232"
                  height="204"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#blob-promenade-2)"
                />
              </svg>
              <span className="absolute bottom-16 left-6 -rotate-3 rounded-full bg-white px-4 py-1.5 font-accent text-sm text-primary-800 shadow-lg">
                {solo.badges[0]}
              </span>
              <span className="absolute top-14 right-6 rotate-6 rounded-full bg-secondary-500 px-4 py-1.5 font-accent text-sm text-surface-950 shadow-lg">
                {solo.badges[1]}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

function GardeSection({ garde }: { garde: GardeContent }) {
  return (
    <section id="garde" className="bg-surface-50 py-16 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <div className="flex flex-col gap-4">
            <p className="font-accent-bold text-lg/7 text-secondary-500">{garde.eyebrow}</p>
            <h2 className="max-w-[30ch] font-accent text-3xl text-balance text-primary-800 sm:text-4xl">
              {garde.heading}
            </h2>
          </div>

          <div
            className="flex flex-col gap-4 text-base/7 text-pretty text-surface-700 [&>p]:m-0"
            dangerouslySetInnerHTML={{ __html: garde.bodyHtml }}
          />

          <p className="max-w-[56ch] text-sm/6 text-surface-600">{garde.hours}</p>

          <dl className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {garde.cards.map((card) => (
              <div
                key={card.title}
                className={`relative flex flex-col gap-3 overflow-hidden rounded-2xl p-6 ${
                  card.icon === 'sun' ? 'bg-secondary-100' : 'bg-primary-100'
                }`}
              >
                <Blob
                  aria-hidden="true"
                  className={`absolute -top-9 -right-7 size-28 ${
                    card.icon === 'sun' ? 'rotate-12 text-secondary-200' : '-rotate-12 text-primary-200'
                  }`}
                />
                <div
                  className={`relative flex size-11 items-center justify-center rounded-lg text-white ${
                    card.icon === 'sun' ? 'bg-secondary-500 text-surface-950' : 'bg-primary-600'
                  }`}
                >
                  {card.icon === 'sun' ? <SunIcon className="size-5" /> : <MoonIcon className="size-5" />}
                </div>
                <dt
                  className={`relative font-accent text-xl ${
                    card.icon === 'sun' ? 'text-secondary-700' : 'text-primary-800'
                  }`}
                >
                  {card.title}
                </dt>
                <dd
                  className={`relative font-accent text-lg ${
                    card.icon === 'sun' ? 'text-secondary-700' : 'text-primary-800'
                  }`}
                >
                  {card.price}
                </dd>
                <dd className="relative text-base/7 text-pretty text-surface-700">{card.text}</dd>
              </div>
            ))}
          </dl>

          <div>
            <PlainButtonLink href={garde.ctaHref} target="_blank" rel="noopener noreferrer" size="lg">
              {garde.ctaLabel} <ArrowNarrowRightIcon />
            </PlainButtonLink>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <Blob className="absolute -bottom-10 -left-8 size-56 -rotate-12 text-primary-200" />
          <Image
            src={garde.photo.src}
            alt={garde.photo.alt}
            width={1200}
            height={1600}
            className="relative aspect-4/5 w-full rounded-xl object-cover outline-1 -outline-offset-1 outline-black/5"
          />
        </div>
      </Container>
    </section>
  )
}

// — Section « Les Réguliers » : 4 modes d'accès à la personnalité des chiens,
// La personnalité des chiens se lit dans la fiche sous le carrousel,
// synchronisée avec le défilement (accessible sans survol sur mobile).

function ReguliersSection({ reguliers }: { reguliers: ReguliersContent }) {
  return (
    <section id="reguliers" className="bg-white py-16 sm:py-24">
      <Container className="flex flex-col gap-8 sm:gap-12">
        <div className="flex flex-col gap-4">
          <p className="font-accent-bold text-lg/7 text-secondary-500">{reguliers.eyebrow}</p>
          <h2 className="max-w-[24ch] font-accent text-3xl text-balance text-primary-800 sm:text-4xl">
            {reguliers.heading}
          </h2>
          <div
            className="max-w-[56ch] text-base/7 text-pretty text-surface-600 sm:max-w-[64ch] lg:max-w-[74ch] [&>p]:m-0"
            dangerouslySetInnerHTML={{ __html: reguliers.bodyHtml }}
          />
          <p className="text-sm/6 text-surface-500 lg:hidden">
            Faites défiler la meute : la fiche du compagnon affiché suit le carrousel.
          </p>
          <p className="hidden text-sm/6 text-surface-500 lg:block">
            Passez sur une carte pour en savoir plus sur leur personnalité.
          </p>
        </div>
      </Container>
      {/* Full-bleed carousel — escapes the container to the screen edges */}
      <DogSlider className="mt-8 sm:mt-12" dogs={reguliers.dogs} />
    </section>
  )
}

function TarifsSection({ tarifs }: { tarifs: TarifsContent }) {
  return (
    <section id="tarifs" className="bg-surface-50 py-16 sm:py-24">
      <Container className="flex flex-col gap-12 sm:gap-16">
        <div className="flex flex-col gap-4">
          <p className="font-accent-bold text-lg/7 text-secondary-500">{tarifs.eyebrow}</p>
          <h2 className="max-w-[24ch] font-accent text-3xl text-balance text-primary-800 sm:text-4xl">
            {tarifs.heading}
          </h2>
          <p className="max-w-[56ch] text-base/7 text-pretty text-surface-700">{tarifs.intro}</p>
        </div>

        <ul role="list" className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {tarifs.plans.map((plan) => (
            <li
              key={plan.title}
              className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-primary-100 p-6"
            >
              <Blob aria-hidden="true" className="absolute -top-9 -right-7 size-28 rotate-12 text-primary-200" />
              <div className="relative flex size-11 items-center justify-center rounded-lg bg-primary-600 text-white">
                {plan.icon === 'sun' ? (
                  <SunIcon className="size-5" />
                ) : plan.icon === 'moon' ? (
                  <MoonIcon className="size-5" />
                ) : (
                  <PawIcon className="size-5" />
                )}
              </div>
              <div className="relative flex flex-col gap-3">
                <h3 className="font-accent text-xl text-primary-800">{plan.title}</h3>
                <p className="font-accent text-4xl text-primary-800 tabular-nums">{plan.price}</p>
                <p className="text-base/7 text-pretty text-surface-700">{plan.description}</p>
              </div>
              <ButtonLink href={plan.ctaHref} target="_blank" rel="noopener noreferrer" className="relative self-start">
                {plan.ctaLabel}
              </ButtonLink>
            </li>
          ))}
        </ul>

        <p className="text-base/6 text-surface-600 sm:text-sm/6">{tarifs.note}</p>
      </Container>
    </section>
  )
}

function ZoneSection({ zone }: { zone: ZoneContent }) {
  return (
    <section id="zone" className="bg-white py-16 sm:py-24">
      <Container className="flex flex-col gap-10 sm:gap-14">
        <div className="flex flex-col gap-4">
          <p className="font-accent-bold text-lg/7 text-secondary-500">{zone.eyebrow}</p>
          <h2 className="max-w-[24ch] font-accent text-3xl text-balance text-primary-800 sm:text-4xl">
            {zone.heading}
          </h2>
          <p className="max-w-[56ch] text-base/7 text-pretty text-surface-700">{zone.intro}</p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
          <div className="flex flex-col gap-4">
            <h3 className="font-accent text-xl text-primary-800">Communes desservies</h3>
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
            <h3 className="font-accent text-xl text-secondary-700">Lieux de promenade</h3>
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
      </Container>
    </section>
  )
}

function ContactSection({ contact }: { contact: ContactContent }) {
  return (
    <section id="contact" className="relative overflow-clip bg-primary-600 py-16 text-white sm:py-24">
      <Blob className="absolute -top-56 -right-40 size-[60rem] rotate-12 text-white/5" />
      <Container className="relative flex flex-col gap-12 sm:gap-16">
        <div className="flex flex-col gap-4">
          <p className="font-accent-bold text-lg/7 text-secondary-500">{contact.eyebrow}</p>
          <h2 className="max-w-[24ch] font-accent text-3xl text-balance sm:text-4xl">{contact.heading}</h2>
          <p className="max-w-[56ch] text-base/7 text-pretty text-primary-100">{contact.intro}</p>
        </div>

        <ul role="list" className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {contact.cards.map((card, index) => (
            <li key={card.title}>
              <a
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col gap-3 overflow-hidden rounded-2xl bg-primary-700 p-6 transition duration-200 hover:-translate-y-0.5 hover:bg-primary-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-400"
              >
                <Blob
                  aria-hidden="true"
                  className={`absolute -top-9 -right-7 size-28 text-white/15 ${
                    index === 0 ? 'rotate-12' : index === 1 ? '-rotate-12' : 'rotate-45'
                  }`}
                />
                <span
                  className={`relative flex size-11 items-center justify-center rounded-lg ${
                    card.icon === 'whatsapp' || card.icon === 'instagram'
                      ? 'bg-white text-primary-700'
                      : 'bg-secondary-500 text-surface-950'
                  }`}
                >
                  {card.icon === 'whatsapp' && <WhatsAppIcon className="size-5" />}
                  {card.icon === 'mail' && <MailIcon className="size-5" />}
                  {card.icon === 'instagram' && <InstagramIcon className="size-5" />}
                </span>
                <h3 className="relative font-accent text-xl">{card.title}</h3>
                <p className="relative text-base/7 text-pretty text-primary-100">{card.text}</p>
                <p className="relative text-base text-secondary-400">{card.value}</p>
                <p className="relative mt-auto pt-2 font-medium text-white underline decoration-white/30 underline-offset-4 group-hover:decoration-white">
                  {card.label}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export async function LandingForet() {
  const { whatsapp } = loadSite()
  const hero = loadHero(whatsapp.number)
  const about = loadAbout()
  const zone = loadZone()
  const bloown = loadBloown()
  const promenades = loadPromenades(whatsapp.number)
  const garde = loadGarde(whatsapp.number)
  const reguliers = loadReguliers()
  const tarifs = loadTarifs(whatsapp.number)
  const contact = loadContact(whatsapp.number)

  return (
    <>
      <HeroSection hero={hero} />

      <AboutSection about={about} />

      <BloownSection bloown={bloown} />

      <PromenadesSection promenades={promenades} />

      <GardeSection garde={garde} />

      <ReguliersSection reguliers={reguliers} />

      <TarifsSection tarifs={tarifs} />

      <ZoneSection zone={zone} />

      <ContactSection contact={contact} />
    </>
  )
}
