'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'

import type { Dog } from '@/lib/content'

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

  function onScroll() {
    const el = trackRef.current
    if (!el) return
    setCanLeft(el.scrollLeft > 8)
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8)
  }

  function scroll(dir: 'left' | 'right') {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector('li')
    const w = card ? card.offsetWidth + 20 : 320
    el.scrollBy({ left: dir === 'right' ? w : -w, behavior: 'smooth' })
  }

  return (
    <div className={`relative ${className}`}>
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
        className="flex gap-5 overflow-x-auto px-6 pb-6 pt-1 [scrollbar-width:none] [scroll-snap-type:x_mandatory] [-webkit-overflow-scrolling:touch] scroll-pl-6 md:px-[max(1.5rem,calc((100%-48rem)/2+1.5rem))] md:scroll-pl-[max(1.5rem,calc((100%-48rem)/2+1.5rem))] lg:px-[max(2.5rem,calc((100%-80rem)/2+2.5rem))] lg:scroll-pl-[max(2.5rem,calc((100%-80rem)/2+2.5rem))]"
      >
        {dogs.map((dog) => (
          <li
            key={dog.name}
            className="group relative flex-none list-none [scroll-snap-align:start]"
            style={{ width: 'clamp(260px, 30vw, 420px)' }}
          >
            {/* Photo */}
            <div className="relative aspect-4/5 overflow-hidden rounded-2xl outline-1 -outline-offset-1 outline-black/5">
              <Image
                src={dog.photo.src}
                alt={dog.photo.alt}
                fill
                sizes="(max-width: 640px) 72vw, (max-width: 1024px) 45vw, 30vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Hover overlay — slides up from bottom */}
              <div className="absolute inset-0 flex translate-y-full flex-col justify-end bg-linear-to-t from-primary-900/95 via-primary-800/90 to-primary-700/60 p-5 text-white transition-transform duration-300 ease-out group-hover:translate-y-0">
                <div className="mb-1.5 flex items-baseline gap-2">
                  <p className="font-accent text-2xl leading-tight">{dog.name}</p>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold leading-4 ${GENDER_BADGE[dog.gender]}`}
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

            {/* Caption */}
            <div className="px-1 pt-3">
              <p className="font-accent text-lg leading-tight text-primary-800">{dog.name}</p>
              <p className="mt-0.5 text-sm text-surface-600">
                {dog.breed} · {dog.age}
              </p>
            </div>
          </li>
        ))}
      </ul>

      {/* Floating arrow nav — centered on the photo row, Airbnb-style */}
      <div className="pointer-events-none absolute inset-x-0 inset-y-0 flex items-center justify-between gap-6 px-10 pb-14">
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
  )
}
