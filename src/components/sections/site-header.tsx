'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import { InstagramIcon } from '@/components/icons/social/instagram-icon'
import { WhatsAppIcon } from '@/components/icons/social/whatsapp-icon'
import type { NavLink } from '@/lib/content'
import Image from 'next/image'

export function SiteHeader({
  navItems,
  whatsappNumber,
  whatsappUrl,
  instagramUrl,
}: {
  navItems: NavLink[]
  whatsappNumber: string
  whatsappUrl: string
  instagramUrl: string
}) {
  const [activeSection, setActiveSection] = useState<string>('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Scrollspy — navItems is in page order, so the first section whose top
  // passes the header line wins.
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[]
      if (sections.length === 0) return

      // At the very bottom of the page, always highlight the last section
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        setActiveSection(sections[sections.length - 1].id)
        return
      }

      const headerLine = window.scrollY + 140
      let current = ''
      for (const section of sections) {
        if (section.getBoundingClientRect().top + window.scrollY <= headerLine) {
          current = section.id
        } else {
          break
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [navItems])

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-7 font-sans">
      <div className="relative mx-auto w-full max-w-5xl">
        {/* The bar — the logo hangs off its left end, outside the pill */}
        <nav
          aria-label="Navigation principale"
          className="flex h-16 w-full items-center rounded-full bg-white/95 pr-3 pl-32 shadow-lg shadow-primary-950/10 ring-1 ring-primary-950/5 backdrop-blur sm:pl-36"
        >
          {/* Desktop Navigation Links - centered */}
          <div className="hidden flex-1 flex-wrap items-center justify-center gap-1 whitespace-nowrap lg:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-sm ${
                    isActive
                      ? 'bg-primary-600 text-white'
                      : 'text-primary-700 hover:bg-primary-50 hover:text-primary-800'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </div>

          {/* Desktop Actions */}
          <div className="flex flex-1 items-center justify-end gap-2 lg:flex-none">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full border border-primary-100 bg-primary-50 px-3.5 py-1.5 text-xs whitespace-nowrap text-primary-800 hover:bg-primary-100 sm:inline-flex"
              title="Discuter sur WhatsApp"
            >
              <WhatsAppIcon className="size-4 shrink-0 text-[#25D366]" />
              {whatsappNumber}
            </a>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hidden size-9 items-center justify-center rounded-full text-surface-500 hover:bg-primary-50 hover:text-primary-700 sm:inline-flex"
            >
              <InstagramIcon className="size-4" />
            </a>

            {/* Mobile: Hamburger button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Ouvrir le menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex size-10 items-center justify-center rounded-full text-primary-700 hover:bg-primary-50 lg:hidden"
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
        </nav>

        {/* Logo — hangs outside the bar, overlapping its left end */}
        <Link
          href="/"
          aria-label="Homepage"
          className="absolute top-1/2 -left-3 z-10 -translate-y-1/2 transition-transform duration-300 hover:-rotate-6 hover:scale-105"
        >
          <Image
            src="/img/logos/logo_sticker.svg"
            alt="Manu &amp; Dogs"
            width={232}
            height={204}
            preload
            className="h-22 w-auto drop-shadow-md sm:h-26"
          />
        </Link>

        {/* Mobile menu — floating panel below the pill */}
        {mobileMenuOpen && (
          <div className="absolute inset-x-0 top-full mx-auto mt-3 rounded-3xl bg-white p-6 shadow-xl ring-1 ring-primary-950/5 lg:hidden">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-2xl px-4 py-2.5 text-lg ${
                    activeSection === item.id
                      ? 'bg-primary-600 text-white'
                      : 'text-primary-700 hover:bg-primary-50 hover:text-primary-800'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-3 border-t border-surface-200 pt-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 text-sm font-semibold text-primary-800"
                >
                  <WhatsAppIcon className="size-5 shrink-0 text-[#25D366]" />
                  <span>WhatsApp : {whatsappNumber}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
