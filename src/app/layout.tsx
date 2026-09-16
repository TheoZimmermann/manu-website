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
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Manu & the Dogs — Promenades et Garde Familiale de Chiens',
  description:
    'Service bienveillant et attentif de promenades en pleine nature et garde familiale à domicile pour vos chiens. Petlets groupes, suivi personnalisé et confiance.',
  icons: {
    icon: '/img/logos/logo_favicon.png',
    shortcut: '/img/logos/logo_favicon.png',
    apple: '/img/logos/logo_favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Inter:ital,opsz,wght@0,14..32,400..700;1,14..32,400..700&family=Titan+One&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-surface-100 text-surface-900 antialiased font-sans dark:bg-surface-950 dark:text-surface-50">
        <>
          <SiteHeader whatsappNumber="+41 79 123 45 67" />

          <Main>{children}</Main>

          <FooterWithNewsletterFormCategoriesAndSocialIcons
            id="footer"
            cta={
              <div className="space-y-4">
                <h3 className="font-display text-2xl tracking-normal text-primary-600 dark:text-primary-200">
                  Offrez à votre chien l’attention qu’il mérite.
                </h3>
                <p className="max-w-md text-sm/6 text-surface-600 dark:text-surface-400">
                  Des balades régulières en pleine nature et une garde chaleureuse à la maison. Premier échange offert
                  pour faire connaissance avec vous et votre chien.
                </p>
                <div className="pt-2">
                  <ButtonLink
                    href="https://wa.me/41791234567?text=Bonjour%20Manu,%20j'aimerais%20faire%20une%20première%20rencontre."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary-600 text-white hover:bg-primary-700 dark:bg-secondary-500 dark:text-surface-950 dark:hover:bg-secondary-400"
                  >
                    Discuter sur WhatsApp (+41 79 123 45 67)
                  </ButtonLink>
                </div>
              </div>
            }
            links={
              <>
                <FooterCategory title="Prestations">
                  <FooterLink href="#promenades">Promenades collectives</FooterLink>
                  <FooterLink href="#promenades">Balades individuelles</FooterLink>
                  <FooterLink href="#garde">Garde familiale de jour</FooterLink>
                  <FooterLink href="#garde">Pension vacances &amp; week-ends</FooterLink>
                </FooterCategory>
                <FooterCategory title="La Troupe">
                  <FooterLink href="#reguliers">Les Réguliers</FooterLink>
                  <FooterLink href="#a-propos">À propos de Manu</FooterLink>
                  <FooterLink href="#a-propos">Philosophie &amp; Sécurité</FooterLink>
                </FooterCategory>
                <FooterCategory title="Contact direct">
                  <FooterLink href="#contact">Coordonnées complètes</FooterLink>
                  <FooterLink
                    href="https://wa.me/41791234567?text=Bonjour%20Manu!"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp : +41 79 123 45 67
                  </FooterLink>
                  <FooterLink href="mailto:contact@manu-and-the-dogs.ch">contact@manu-and-the-dogs.ch</FooterLink>
                  <FooterLink href="https://instagram.com/manuandthedogs" target="_blank" rel="noopener noreferrer">
                    Instagram @manuandthedogs
                  </FooterLink>
                </FooterCategory>
              </>
            }
            fineprint={`© ${new Date().getFullYear()} Manu & the Dogs. Tous droits réservés.`}
            socialLinks={
              <>
                <SocialLink
                  href="https://wa.me/41791234567?text=Bonjour%20Manu!"
                  name="WhatsApp"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="size-5" />
                </SocialLink>
                <SocialLink
                  href="https://instagram.com/manuandthedogs"
                  name="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramIcon className="size-5" />
                </SocialLink>
              </>
            }
          />
        </>
      </body>
    </html>
  )
}
