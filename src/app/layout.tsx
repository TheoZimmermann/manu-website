import { BloownPeek } from '@/components/elements/bloown-peek'
import { ButtonLink } from '@/components/elements/button'
import { Main } from '@/components/elements/main'
import { InstagramIcon } from '@/components/icons/social/instagram-icon'
import { WhatsAppIcon } from '@/components/icons/social/whatsapp-icon'
import {
  FooterCategory,
  FooterLink,
  FooterWithNewsletterFormCategoriesAndSocialIcons,
  SocialLink,
} from '@/components/sections/footer-with-newsletter-form-categories-and-social-icons'
import { SiteHeader } from '@/components/sections/site-header'
import { StructuredData } from '@/components/seo/structured-data'
import { loadSite, waUrl } from '@/lib/content'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'

// Inter — auto-hébergée via next/font/local : les fichiers woff2 sont commis
// (build hermétique, aucune dépendance réseau au moment du build).
const inter = localFont({
  src: [
    { path: '../fonts/inter-latin.woff2', weight: '100 900', style: 'normal' },
    { path: '../fonts/inter-latin-ext.woff2', weight: '100 900', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-inter',
})

const SITE_URL = 'https://manu-and-dogs.ch/'

export function generateMetadata(): Metadata {
  const { metadata } = loadSite()
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: metadata.title,
      template: '%s | Manu & Dogs',
    },
    description: metadata.description,
    alternates: { canonical: SITE_URL },
    openGraph: {
      type: 'website',
      locale: 'fr_CH',
      url: SITE_URL,
      siteName: 'Manu & Dogs',
      title: metadata.title,
      description: metadata.description,
      images: [
        {
          url: '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: 'Les chiens de Manu & Dogs barbotant dans la rivière pendant une promenade',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: metadata.title,
      description: metadata.description,
      images: ['/og-image.jpg'],
    },
    icons: {
      icon: [
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      ],
      shortcut: '/favicon.ico',
      apple: '/apple-touch-icon.png',
    },
    manifest: '/site.webmanifest',
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const site = loadSite()

  return (
    <html lang="fr-CH" className={`${inter.variable} scroll-smooth`}>
      <head>
        {/* Brother 1816 / Brother 1816 Printed — the logo lettering, via Adobe Fonts.
            À migrer vers next/font/local (licence Adobe le permet) dès que les
            fichiers woff2 exportés depuis Adobe Fonts sont ajoutés au dépôt. */}
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="" />
        <link rel="preconnect" href="https://p.typekit.net" crossOrigin="" />
        <link rel="stylesheet" href="https://use.typekit.net/dbd8unx.css" />
      </head>
      <body className="min-h-screen bg-surface-100 font-sans text-surface-900 antialiased dark:bg-surface-950 dark:text-surface-50">
        <SiteHeader
          navItems={site.nav}
          whatsappNumber={site.whatsapp.number}
          whatsappUrl={waUrl(site.whatsapp.number, site.whatsapp.contactPrefill)}
          instagramUrl={site.instagram.url}
        />

        <BloownPeek />

        <Main>{children}</Main>

        <StructuredData />

        <FooterWithNewsletterFormCategoriesAndSocialIcons
          id="footer"
          cta={
            <div className="space-y-4">
              <h3 className="font-accent text-2xl tracking-normal text-white">{site.footer.ctaHeading}</h3>
              <p className="max-w-md text-sm/6 text-primary-200">{site.footer.ctaText}</p>
              <div className="pt-2">
                <ButtonLink
                  href={site.footer.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dark:bg-secondary-500 dark:text-surface-950 dark:hover:bg-secondary-400"
                >
                  {site.footer.ctaButtonLabel}
                </ButtonLink>
              </div>
            </div>
          }
          links={
            <>
              {site.footer.categories.map((category) => (
                <FooterCategory key={category.title} title={category.title}>
                  {category.links.map((link) => (
                    <FooterLink key={link.label} href={link.href}>
                      {link.label}
                    </FooterLink>
                  ))}
                </FooterCategory>
              ))}
            </>
          }
          fineprint={site.footer.fineprint}
          socialLinks={
            <>
              {site.footer.socials.map((social) => (
                <SocialLink
                  key={social.name}
                  href={social.url}
                  name={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon === 'whatsapp' ? (
                    <WhatsAppIcon className="size-5" />
                  ) : (
                    <InstagramIcon className="size-5" />
                  )}
                </SocialLink>
              ))}
            </>
          }
        />
      </body>
    </html>
  )
}
