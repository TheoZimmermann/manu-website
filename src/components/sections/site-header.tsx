'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import { ButtonLink } from '@/components/elements/button'
import { InstagramIcon } from '@/components/icons/social/instagram-icon'
import { WhatsAppIcon } from '@/components/icons/social/whatsapp-icon'
import Image from 'next/image'

const NAV_ITEMS = [
  { href: '#promenades', id: 'promenades', label: 'Promenades' },
  { href: '#garde', id: 'garde', label: 'Garde' },
  { href: '#reguliers', id: 'reguliers', label: 'Les Réguliers' },
  { href: '#a-propos', id: 'a-propos', label: 'À propos' },
  { href: '#contact', id: 'contact', label: 'Contact' },
]

export function SiteHeader({
  whatsappNumber = '+41 79 123 45 67',
  whatsappUrl = 'https://wa.me/41791234567?text=Bonjour%20Manu,%20je%20souhaiterais%20des%20renseignements%20pour%20mon%20chien.',
  instagramUrl = 'https://instagram.com/manuandthedogs',
}: {
  whatsappNumber?: string
  whatsappUrl?: string
  instagramUrl?: string
}) {
  const [activeSection, setActiveSection] = useState<string>('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Scrollspy implementation
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140
      const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[]

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section.offsetTop <= scrollPosition) {
          setActiveSection(section.id)
          return
        }
      }

      if (window.scrollY < 200) {
        setActiveSection('')
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-primary-700/60 bg-primary-600/95 backdrop-blur-md text-white shadow-sm">
      <nav aria-label="Navigation principale">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Logo */}
          <div className="flex shrink-0 items-center">
            <Link href="/" aria-label="Accueil Manu & the Dogs">
              <Image
                src="/img/logos/logo_letter.svg"
                alt="Manu & the Dogs"
                width={220}
                height={164}
                priority
                className="h-14 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation Links - Always on one line, with Scrollspy */}
          <div className="hidden flex-nowrap items-center gap-5 whitespace-nowrap lg:flex xl:gap-8 font-sans">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`text-sm tracking-wide transition ${isActive
                    ? 'font-bold text-secondary-400 underline decoration-secondary-500 decoration-3 underline-offset-8'
                    : 'font-normal text-primary-100 hover:text-white'
                    }`}
                >
                  {item.label}
                </a>
              )
            })}
          </div>

          {/* Desktop Actions - WhatsApp with full phone number on one line */}
          <div className="hidden flex-nowrap items-center gap-3 whitespace-nowrap sm:flex xl:gap-4 font-sans">
            {/* WhatsApp Link displaying full number */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white shadow-2xs transition hover:border-secondary-400 hover:bg-white/20"
              title="Discuter sur WhatsApp"
            >
              <WhatsAppIcon className="size-4 shrink-0 text-[#25D366]" />
              <span className="font-mono text-xs">{whatsappNumber}</span>
            </a>

            {/* Instagram Link */}
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex size-8 items-center justify-center rounded-full text-primary-100 transition hover:bg-white/15 hover:text-white"
            >
              <InstagramIcon className="size-4" />
            </a>


          </div>

          {/* Mobile Actions: Phone icon + Hamburger button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex size-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white shadow-2xs"
            >
              <WhatsAppIcon className="size-4 text-[#25D366]" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Ouvrir le menu"
              className="inline-flex rounded-full p-2 text-white hover:bg-white/10"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-6">
                <path
                  fillRule="evenodd"
                  d="M3.748 8.248a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75ZM3.748 15.75a.75.75 0 0 1 .75-.751h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="border-b border-primary-700 bg-primary-700 px-6 py-6 lg:hidden">
            <div className="flex flex-col gap-4 font-sans">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg transition ${activeSection === item.id
                    ? 'font-bold text-secondary-400'
                    : 'text-primary-100 hover:text-white'
                    }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-3 border-t border-primary-600 pt-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-semibold text-white"
                >
                  <WhatsAppIcon className="size-5 text-[#25D366]" />
                  <span>WhatsApp : {whatsappNumber}</span>
                </a>

              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
