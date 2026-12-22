import fs from 'node:fs'
import path from 'node:path'

import matter from 'gray-matter'
import { marked } from 'marked'

/**
 * Contenu éditable dans les fichiers markdown de `content/`.
 * Chaque section correspond à un fichier : content/site.md, content/home/*.md
 * Modifier un fichier puis lancer `npm run deploy` (build + wrangler deploy)
 * suffit à mettre le site à jour.
 */

const CONTENT_DIR = path.join(process.cwd(), 'content')

// — Types de contenu —

export type NavLink = { id: string; href: string; label: string }

export type Photo = { src: string; alt: string }

export type SiteContent = {
  metadata: { title: string; description: string }
  whatsapp: { number: string; contactPrefill: string }
  instagram: { url: string }
  nav: NavLink[]
  footer: {
    ctaHeading: string
    ctaText: string
    ctaButtonLabel: string
    ctaHref: string
    categories: { title: string; links: NavLink[] }[]
    socials: { name: string; icon: 'whatsapp' | 'instagram'; url: string }[]
    fineprint: string
  }
}

export type HeroContent = {
  eyebrow: string
  h1: string
  title: string
  highlight: string
  intro: string
  ctaPrimary: { label: string; href: string }
  ctaSecondary: { label: string; href: string }
  badge: string
  photo: Photo
  photoSecondary: Photo
}

export type AboutContent = {
  eyebrow: string
  heading: string
  photo: Photo
  stats: { value: string; description: string }[]
  /** Paragraphes en HTML, rendus à partir du corps markdown du fichier */
  bodyHtml: string
}

export type ServiceContent = {
  title: string
  price: string
  description: string
  points: string[]
  ctaLabel: string
  ctaHref: string
  photo: Photo
  badges: string[]
}

export type PromenadesContent = {
  eyebrow: string
  heading: string
  intro: string
  hoursChips: string[]
  services: ServiceContent[]
}

export type GardeContent = {
  eyebrow: string
  heading: string
  photo: Photo
  hours: string
  cards: { icon: 'sun' | 'moon'; title: string; price: string; text: string }[]
  ctaLabel: string
  ctaHref: string
  bodyHtml: string
}

export type ZoneContent = {
  eyebrow: string
  heading: string
  intro: string
  communes: string[]
  walkPlaces: string[]
  bodyHtml: string
}

export type FaqItem = { question: string; answer: string }

export type FaqPageContent = {
  eyebrow: string
  heading: string
  intro: string
  items: FaqItem[]
}

export type MentionsLegalesContent = {
  eyebrow: string
  heading: string
  sections: { title: string; body: string }[]
}

export type TarifPlan = {
  title: string
  icon: 'paw' | 'sun' | 'moon'
  price: string
  description: string
  ctaLabel: string
  ctaHref: string
}

export type TarifsContent = {
  eyebrow: string
  heading: string
  intro: string
  note: string
  plans: TarifPlan[]
}

export type Dog = {
  name: string
  breed: string
  gender: 'mâle' | 'femelle'
  age: string
  personality: string
  photo: Photo
}

export type ReguliersContent = {
  eyebrow: string
  heading: string
  dogs: Dog[]
  bodyHtml: string
}

export type ContactCardInput = {
  icon: 'whatsapp' | 'mail' | 'instagram'
  title: string
  text: string
  value: string
  label: string
  url?: string
  waPrefill?: string
}

export type ContactCard = Omit<ContactCardInput, 'url' | 'waPrefill'> & { href: string }

export type ContactContent = {
  eyebrow: string
  heading: string
  intro: string
  cards: ContactCard[]
}

// — Lecture des fichiers —

function readSection(relPath: string): { data: Record<string, unknown>; body: string } {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, relPath), 'utf8')
  const { data, content } = matter(raw)
  return { data: data as Record<string, unknown>, body: content.trim() }
}

/** Corps markdown → HTML (rendu à la construction ; contenu de confiance) */
export function markdownToHtml(md: string): string {
  return marked.parse(md, { async: false })
}

/** Lien WhatsApp wa.me à partir du numéro et d'un message pré-rempli */
export function waUrl(number: string, text?: string): string {
  const digits = number.replace(/\D/g, '')
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}

/** Remplace {number} et {year} dans les textes du fichier site.md */
function applyTokens(text: string, number: string): string {
  return text.replaceAll('{number}', number).replaceAll('{year}', String(new Date().getFullYear()))
}

// — Chargeurs par section —

export function loadSite(): SiteContent {
  const { data } = readSection('site.md')
  const whatsapp = data.whatsapp as SiteContent['whatsapp']
  const number = whatsapp.number
  const footer = data.footer as {
    ctaHeading: string
    ctaText: string
    ctaButtonLabel: string
    ctaWaPrefill: string
    categories: SiteContent['footer']['categories']
    socials: { name: string; icon: 'whatsapp' | 'instagram'; url?: string; waPrefill?: string }[]
    fineprint: string
  }

  return {
    metadata: data.metadata as SiteContent['metadata'],
    whatsapp,
    instagram: data.instagram as SiteContent['instagram'],
    nav: data.nav as NavLink[],
    footer: {
      ctaHeading: footer.ctaHeading,
      ctaText: footer.ctaText,
      ctaButtonLabel: applyTokens(footer.ctaButtonLabel, number),
      ctaHref: waUrl(number, footer.ctaWaPrefill),
      categories: footer.categories,
      socials: footer.socials.map((social) => ({
        name: social.name,
        icon: social.icon,
        url: social.url ?? waUrl(number, social.waPrefill),
      })),
      fineprint: applyTokens(footer.fineprint, number),
    },
  }
}

export function loadHero(number: string): HeroContent {
  const { data } = readSection('home/hero.md')
  const ctaPrimary = data.ctaPrimary as { label: string; waPrefill: string }
  return {
    eyebrow: data.eyebrow as string,
    h1: data.h1 as string,
    title: data.title as string,
    highlight: data.highlight as string,
    intro: data.intro as string,
    ctaPrimary: { label: ctaPrimary.label, href: waUrl(number, ctaPrimary.waPrefill) },
    ctaSecondary: data.ctaSecondary as HeroContent['ctaSecondary'],
    badge: data.badge as string,
    photo: data.photo as Photo,
    photoSecondary: data.photoSecondary as Photo,
  }
}

export function loadAbout(): AboutContent {
  const { data, body } = readSection('home/about.md')
  return {
    eyebrow: data.eyebrow as string,
    heading: data.heading as string,
    photo: data.photo as Photo,
    stats: data.stats as AboutContent['stats'],
    bodyHtml: markdownToHtml(body),
  }
}

export function loadPromenades(number: string): PromenadesContent {
  const { data } = readSection('home/promenades.md')
  const services = (data.services as (Omit<ServiceContent, 'ctaHref'> & { waPrefill: string })[]).map(
    ({ waPrefill, ...service }) => ({ ...service, ctaHref: waUrl(number, waPrefill) }),
  )
  return {
    eyebrow: data.eyebrow as string,
    heading: data.heading as string,
    intro: data.intro as string,
    hoursChips: data.hoursChips as string[],
    services,
  }
}

/** Section « Zone desservie » — communes de ramassage et lieux de promenade */
export function loadZone(): ZoneContent {
  const { data } = readSection('home/zone.md')
  return {
    eyebrow: data.eyebrow as string,
    heading: data.heading as string,
    intro: data.intro as string,
    communes: data.communes as string[],
    walkPlaces: data.walkPlaces as string[],
    bodyHtml: '',
  }
}

/** Section « Bloown » — l'assistante de Manu */
export type BloownContent = {
  eyebrow: string
  heading: string
  intro: string
  roles: string[]
  photo: Photo
  card: {
    header: string
    stamp: string
    role: string
    mission: string
    fields: { label: string; value: string }[]
    seal: string
  }
}

export function loadBloown(): BloownContent {
  const { data } = readSection('home/bloown.md')
  return {
    eyebrow: data.eyebrow as string,
    heading: data.heading as string,
    intro: data.intro as string,
    roles: data.roles as string[],
    photo: data.photo as Photo,
    card: data.card as BloownContent['card'],
  }
}

/** Section « FAQ » de la page d'accueil */
export function loadFaq(): FaqPageContent {
  const { data } = readSection('home/faq.md')
  return {
    eyebrow: data.eyebrow as string,
    heading: data.heading as string,
    intro: '',
    items: data.items as FaqItem[],
  }
}

/** Page « FAQ » — questions de la page d'accueil + questions supplémentaires */
export function loadFaqPage(): FaqPageContent {
  const { items } = loadFaq()
  const { data } = readSection('faq-page.md')
  return {
    eyebrow: data.eyebrow as string,
    heading: data.heading as string,
    intro: data.intro as string,
    items: [...items, ...(data.extraItems as FaqItem[])],
  }
}

/** Page « Mentions légales » */
export function loadMentionsLegales(): MentionsLegalesContent {
  const { data } = readSection('mentions-legales.md')
  return {
    eyebrow: data.eyebrow as string,
    heading: data.heading as string,
    sections: data.sections as MentionsLegalesContent['sections'],
  }
}

/** Page « Conditions générales de service (CGS) » */
export function loadCgs(): { eyebrow: string; heading: string; intro: string; bodyHtml: string } {
  const { data, body } = readSection('cgs.md')
  return {
    eyebrow: data.eyebrow as string,
    heading: data.heading as string,
    intro: data.intro as string,
    bodyHtml: markdownToHtml(body),
  }
}

/** Pages zones — une page par zone de promenade (content/zones/*.md) */
const ZONE_SLUGS = ['crissier', 'renens', 'lausanne-ouest'] as const

export function getZoneSlugs(): string[] {
  return [...ZONE_SLUGS]
}

export function loadZonePage(
  slug: string,
): (ZoneContent & { slug: string; title: string; description: string; h1: string }) | null {
  if (!ZONE_SLUGS.includes(slug as (typeof ZONE_SLUGS)[number])) return null
  const { data } = readSection(`zones/${slug}.md`)
  return {
    slug,
    title: data.title as string,
    description: data.description as string,
    h1: data.h1 as string,
    eyebrow: data.eyebrow as string,
    heading: data.heading as string,
    intro: data.intro as string,
    communes: data.communes as string[],
    walkPlaces: data.walkPlaces as string[],
    bodyHtml: markdownToHtml(data.body as string),
  }
}

export function loadGarde(number: string): GardeContent {
  const { data, body } = readSection('home/garde.md')
  return {
    eyebrow: data.eyebrow as string,
    heading: data.heading as string,
    photo: data.photo as Photo,
    hours: data.hours as string,
    cards: data.cards as GardeContent['cards'],
    ctaLabel: data.ctaLabel as string,
    ctaHref: waUrl(number, data.ctaWaPrefill as string),
    bodyHtml: markdownToHtml(body),
  }
}

export function loadTarifs(number: string): TarifsContent {
  const { data } = readSection('home/tarifs.md')
  const plans = (data.plans as (Omit<TarifPlan, 'ctaHref'> & { waPrefill: string })[]).map(
    ({ waPrefill, ...plan }) => ({ ...plan, ctaHref: waUrl(number, waPrefill) }),
  )
  return {
    eyebrow: data.eyebrow as string,
    heading: data.heading as string,
    intro: data.intro as string,
    note: data.note as string,
    plans,
  }
}

export function loadReguliers(): ReguliersContent {
  const { data, body } = readSection('home/reguliers.md')
  return {
    eyebrow: data.eyebrow as string,
    heading: data.heading as string,
    dogs: data.dogs as Dog[],
    bodyHtml: markdownToHtml(body),
  }
}

export function loadContact(number: string): ContactContent {
  const { data } = readSection('home/contact.md')
  const cards: ContactCard[] = (data.cards as ContactCardInput[]).map((card) => ({
    ...card,
    href: card.waPrefill ? waUrl(number, card.waPrefill) : (card.url as string),
  }))
  return {
    eyebrow: data.eyebrow as string,
    heading: data.heading as string,
    intro: data.intro as string,
    cards,
  }
}
