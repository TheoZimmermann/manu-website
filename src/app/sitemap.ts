import { getZoneSlugs } from '@/lib/content'
import type { MetadataRoute } from 'next'

const SITE_URL = 'https://manu-and-dogs.ch/'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}faq/` },
    { url: `${SITE_URL}mentions-legales/` },
    { url: `${SITE_URL}conditions-generales/` },
    ...getZoneSlugs().map((slug) => ({ url: `${SITE_URL}promenade-chien/${slug}/` })),
  ]
}
