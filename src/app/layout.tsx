import { ButtonLink } from '@/components/elements/button'
import { BloownPeek } from '@/components/elements/bloown-peek'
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
import { loadSite, waUrl } from '@/lib/content'
import type { Metadata } from 'next'
import './globals.css'

export function generateMetadata(): Metadata {
  const { metadata } = loadSite()
  return {
    title: metadata.title,
    description: metadata.description,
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
    <html lang="fr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,400..700;1,14..32,400..700&display=swap"
          rel="stylesheet"
        />
        {/* Brother 1816 / Brother 1816 Printed — the logo lettering, via Adobe Fonts */}
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="" />
        <link rel="preconnect" href="https://p.typekit.net" crossOrigin="" />
        <link rel="stylesheet" href="https://use.typekit.net/dbd8unx.css" />
      </head>
      <body className="min-h-screen bg-surface-100 font-sans text-surface-900 antialiased dark:bg-surface-950 dark:text-surface-50">
        <>
          <SiteHeader
            navItems={site.nav}
            whatsappNumber={site.whatsapp.number}
            whatsappUrl={waUrl(site.whatsapp.number, site.whatsapp.contactPrefill)}
            instagramUrl={site.instagram.url}
          />

          <BloownPeek />

          <Main>{children}</Main>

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
                    {social.icon === 'whatsapp' ? <WhatsAppIcon className="size-5" /> : <InstagramIcon className="size-5" />}
                  </SocialLink>
                ))}
              </>
            }
          />
        </>
      </body>
    </html>
  )
}
