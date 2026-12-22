'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'

import type { Dog } from '@/lib/content'

/**
 * Carrousel de la meute, deux comportements selon la taille d'écran :
 * - desktop (lg+) : overlay au survol de la carte, comme à l'origine
 * - mobile/tablette : pas d'overlay (inaccessible au doigt) — en faisant
 *   défiler les cartes, une fiche fixe sous le carrousel affiche le nom et
 *   la personnalité du chien visible.
 */
const GENDER_BADGE: Record<Dog['gender'], string> = {
  mâle: 'bg-sky-100 text-sky-700',
  femelle: 'bg-rose-100 text-rose-700',
}

const GENDER_SYMBOL: Record<Dog['gender'], string> = {
  mâle: '♂',
  femelle: '♀',
}

export function DogSlider({ dogs, className = '' }: { dogs: Dog[]; className?: string }) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)

  function onScroll() {
    const el = trackRef.current
    if (!el) return
    setCanLeft(el.scrollLeft > 8)
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8)
    const card = el.querySelector('li')
    const w = card ? card.offsetWidth + 20 : 340
    setActiveIndex(Math.min(dogs.length - 1, Math.max(0, Math.round(el.scrollLeft / w))))
  }

  function scroll(dir: 'left' | 'right') {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector('li')
    const w = card ? card.offsetWidth + 20 : 320
    el.scrollBy({ left: dir === 'right' ? w : -w, behavior: 'smooth' })
  }

  const active = dogs[activeIndex]

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        {/* Left fade hint */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-linear-to-r from-white to-transparent transition-opacity duration-200 sm:w-16 ${canLeft ? 'opacity-100' : 'opacity-0'}`}
        />
        {/* Right fade hint – always visible to signal overflow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-white to-transparent sm:w-24"
        />

        {/* Scrollable track — full-bleed, first card aligned with the section container */}
        <ul
          ref={trackRef}
          role="list"
          onScroll={onScroll}
          className="flex [scroll-snap-type:x_mandatory] scroll-pl-6 [scrollbar-width:none] gap-5 overflow-x-auto px-6 pt-1 pb-6 [-webkit-overflow-scrolling:touch] md:scroll-pl-[max(1.5rem,calc((100%-48rem)/2+1.5rem))] md:px-[max(1.5rem,calc((100%-48rem)/2+1.5rem))] lg:scroll-pl-[max(2.5rem,calc((100%-80rem)/2+2.5rem))] lg:px-[max(2.5rem,calc((100%-80rem)/2+2.5rem))]"
        >
          {dogs.map((dog) => (
            <li
              key={dog.name}
              className="group relative flex-none [scroll-snap-align:start] list-none"
              style={{ width: 'clamp(260px, 30vw, 420px)' }}
            >
              {/* Photo + overlay au survol (desktop uniquement) */}
              <div className="relative aspect-4/5 overflow-hidden rounded-2xl outline-1 -outline-offset-1 outline-black/5">
                <Image
                  src={dog.photo.src}
                  alt={dog.photo.alt}
                  fill
                  sizes="(max-width: 640px) 72vw, (max-width: 1024px) 45vw, 30vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 hidden translate-y-full flex-col justify-end bg-linear-to-t from-primary-900/95 via-primary-800/90 to-primary-700/60 p-5 text-white transition-transform duration-300 ease-out lg:flex lg:group-hover:translate-y-0">
                  <div className="mb-1.5 flex items-baseline gap-2">
                    <p className="font-accent text-2xl leading-tight">{dog.name}</p>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] leading-4 font-semibold ${GENDER_BADGE[dog.gender]}`}
                    >
                      {GENDER_SYMBOL[dog.gender]} {dog.gender}
                    </span>
                  </div>
                  <p className="mb-2 text-xs font-semibold text-secondary-300">
                    {dog.breed} · {dog.age}
                  </p>
                  <p className="text-sm/6 text-primary-100">{dog.personality}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Floating arrow nav — centered on the photo row, Airbnb-style */}
        <div className="pointer-events-none absolute inset-x-0 inset-y-0 flex items-center justify-between gap-6 px-10">
          <button
            onClick={() => scroll('left')}
            disabled={!canLeft}
            aria-label="Voir les chiens précédents"
            className={`pointer-events-auto inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/90 text-primary-800 shadow-lg ring-1 ring-black/5 backdrop-blur transition hover:bg-white disabled:pointer-events-none disabled:opacity-0 ${canLeft ? 'opacity-100' : 'opacity-0'}`}
          >
            <svg className="size-4" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 12 6 8l4-4" />
            </svg>
          </button>
          <button
            onClick={() => scroll('right')}
            disabled={!canRight}
            aria-label="Voir les chiens suivants"
            className={`pointer-events-auto inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/90 text-primary-800 shadow-lg ring-1 ring-black/5 backdrop-blur transition hover:bg-white disabled:pointer-events-none disabled:opacity-0 ${canRight ? 'opacity-100' : 'opacity-0'}`}
          >
            <svg className="size-4" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 4l4 4-4 4" />
            </svg>
          </button>
        </div>
      </div>

      {/* Fiche du chien affiché — synchronisée avec le défilement (mobile/tablette) */}
      {active && (
        <div className="px-6 md:px-[max(1.5rem,calc((100%-48rem)/2+1.5rem))] lg:hidden">
          <div className="flex min-h-32 flex-col gap-1 rounded-3xl bg-surface-50 p-5 sm:min-h-28 sm:p-6">
            <p className="font-accent text-lg leading-tight text-primary-800">
              {active.name}{' '}
              <span className="text-sm font-normal text-surface-600">
                · {active.breed} · {active.age}
              </span>
            </p>
            <p className="max-w-[72ch] text-base/7 text-pretty text-surface-700">{active.personality}</p>
          </div>
        </div>
      )}
    </div>
  )
}
