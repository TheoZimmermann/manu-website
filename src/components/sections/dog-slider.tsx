'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'

type Dog = {
  name: string
  breed: string
  gender: 'mâle' | 'femelle'
  age: string
  tag: string
  personality: string
  imgSrc: string
  imgAlt: string
}

const DOGS: Dog[] = [
  {
    name: 'Mizako',
    breed: 'Husky Sibérien',
    gender: 'femelle',
    age: '9 ans',
    tag: 'Reine des grands espaces',
    personality:
      'Digne et mystérieuse, Mizako adore les longues sorties en forêt et communique à grand renfort de hurlements très expressifs.',
    imgSrc:
      'https://images.unsplash.com/photo-1590419690008-905895e8fe0d?auto=format&fit=crop&w=800&q=80',
    imgAlt: 'Mizako le Husky Sibérien femelle',
  },
  {
    name: 'Léo',
    breed: 'Lagotto Romagnolo',
    gender: 'mâle',
    age: '5 ans',
    tag: 'Détective truffes',
    personality:
      'Léo renifle tout, partout, tout le temps. Son nez est une arme de précision et les balades en forêt sont pour lui de véritables missions secrètes.',
    imgSrc:
      'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80',
    imgAlt: 'Léo le Lagotto mâle',
  },
  {
    name: 'Moka',
    breed: 'Berger Australien',
    gender: 'femelle',
    age: '6 mois',
    tag: 'Chiot à 200%',
    personality:
      "Moka carbure au triple expresso. Elle est passée maîtresse dans l'art du croc-en-jambe et des yeux de biche repentants juste après.",
    imgSrc:
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80',
    imgAlt: 'Moka le Berger Australien femelle',
  },
  {
    name: 'Bianca',
    breed: 'Spitz Japonais',
    gender: 'femelle',
    age: '6 mois',
    tag: 'Flocon de neige',
    personality:
      "Blanche immaculée et adorablement fière, Bianca sait très bien qu'elle est la plus belle de la troupe — et ne cherche pas à le dissimuler.",
    imgSrc:
      'https://images.unsplash.com/photo-1575535468632-345892291673?auto=format&fit=crop&w=800&q=80',
    imgAlt: 'Bianca le Spitz Japonais femelle',
  },
  {
    name: 'Eddy',
    breed: 'Border Collie mix',
    gender: 'mâle',
    age: '2 ans',
    tag: 'Chef de meute autoproclamé',
    personality:
      "Eddy organise, supervise et arbitre. Il vous regarde avec une intensité déconcertante et semble toujours avoir un plan d'action en tête.",
    imgSrc:
      'https://images.unsplash.com/photo-1503256207526-0d5523284845?auto=format&fit=crop&w=800&q=80',
    imgAlt: 'Eddy le Border Collie mix mâle',
  },
  {
    name: 'Bucky',
    breed: 'Bouledogue américain mix',
    gender: 'mâle',
    age: '9 ans',
    tag: 'Expert siestes',
    personality:
      'Bucky a perfectionné la sieste au rang d\'art de vivre. Il avance tranquille, à son rythme, et recharge les batteries de tout le monde.',
    imgSrc:
      'https://images.unsplash.com/photo-1567014543648-e4391c989aab?auto=format&fit=crop&w=800&q=80',
    imgAlt: 'Bucky le Bouledogue américain mix mâle',
  },
  {
    name: 'Sky',
    breed: 'Shih Tzu',
    gender: 'mâle',
    age: '12 ans',
    tag: 'Sage ancêtre',
    personality:
      'Sky a tout vu, tout vécu. Doyen de la troupe, il se déplace avec une dignité royale et reçoit les hommages qui lui sont dus avec une grâce infinie.',
    imgSrc:
      'https://images.unsplash.com/photo-1623625434462-e5e42318ae49?auto=format&fit=crop&w=800&q=80',
    imgAlt: 'Sky le Shih Tzu mâle',
  },
  {
    name: 'Athéna',
    breed: 'Cavalier King Charles',
    gender: 'femelle',
    age: '9 mois',
    tag: 'Petite princesse',
    personality:
      "Athéna est aussi douce que mignonne. Elle glisse partout, se colle à tout le monde et adore s'endormir sur les pieds de Manu.",
    imgSrc:
      'https://images.unsplash.com/photo-1610878180933-123728745d22?auto=format&fit=crop&w=800&q=80',
    imgAlt: 'Athéna le Cavalier King Charles femelle',
  },
  {
    name: 'Augie',
    breed: 'Whippet mix',
    gender: 'mâle',
    age: '6 ans',
    tag: 'Fusée furtive',
    personality:
      'Augie passe de zéro à cent en une fraction de seconde, puis se transforme en lévrier de canapé pour le reste de la journée. Pas de demi-mesure.',
    imgSrc:
      'https://images.unsplash.com/photo-1514984879728-be0aff75a6e8?auto=format&fit=crop&w=800&q=80',
    imgAlt: 'Augie le Whippet mix mâle',
  },
  {
    name: 'Stitch',
    breed: 'Berger Australien',
    gender: 'mâle',
    age: '5 ans',
    tag: 'Athlète inconditionnel',
    personality:
      'Stitch court, saute, nage… et recommence. Son énergie débordante est une source d\'inspiration pour tous les autres chiens de la balade.',
    imgSrc:
      'https://images.unsplash.com/photo-1588943211346-0908a1fb0b01?auto=format&fit=crop&w=800&q=80',
    imgAlt: 'Stitch le Berger Australien mâle',
  },
  {
    name: 'Maika',
    breed: 'Berger Blanc Suisse',
    gender: 'femelle',
    age: '2 ans',
    tag: 'Âme sensible',
    personality:
      "Maika est attentive, élégante et profondément empathique. Elle sent quand quelqu'un a besoin d'un câlin et se propose spontanément comme thérapie.",
    imgSrc:
      'https://images.unsplash.com/photo-1551717743-49959800b1f6?auto=format&fit=crop&w=800&q=80',
    imgAlt: 'Maika le Berger Blanc Suisse femelle',
  },
]

const GENDER_BADGE: Record<Dog['gender'], string> = {
  mâle: 'bg-sky-100 text-sky-700',
  femelle: 'bg-rose-100 text-rose-700',
}

const GENDER_SYMBOL: Record<Dog['gender'], string> = {
  mâle: '♂',
  femelle: '♀',
}

export function DogSlider() {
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
    const w = card ? card.offsetWidth + 16 : 280
    el.scrollBy({ left: dir === 'right' ? w : -w, behavior: 'smooth' })
  }

  return (
    <div className="relative">
      {/* Left fade hint */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-surface-50 to-transparent transition-opacity duration-200 ${canLeft ? 'opacity-100' : 'opacity-0'}`}
      />
      {/* Right fade hint – always visible to signal overflow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-surface-50 to-transparent"
      />

      {/* Scrollable track */}
      <ul
        ref={trackRef}
        role="list"
        onScroll={onScroll}
        className="flex gap-4 overflow-x-auto px-1 pb-4 pt-1 [scrollbar-width:none] [scroll-snap-type:x_mandatory] [-webkit-overflow-scrolling:touch]"
      >
        {DOGS.map((dog) => (
          <li
            key={dog.name}
            className="group relative flex-none list-none overflow-hidden rounded-2xl border border-surface-200 bg-white shadow-sm [scroll-snap-align:start]"
            style={{ width: 'clamp(200px, 22vw, 252px)' }}
          >
            {/* Photo */}
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={dog.imgSrc}
                alt={dog.imgAlt}
                fill
                sizes="(max-width: 640px) 55vw, 22vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Amber badge */}
              <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-secondary-500 px-2.5 py-0.5 text-[11px] font-bold leading-5 text-surface-950 shadow-xs">
                {dog.tag}
              </span>
            </div>

            {/* Default footer */}
            <div className="px-3.5 py-3 transition-opacity duration-200 group-hover:opacity-0">
              <p className="font-display text-base leading-tight text-primary-700">{dog.name}</p>
              <p className="mt-0.5 text-xs text-surface-600">{dog.breed}</p>
            </div>

            {/* Hover overlay — slides up from bottom */}
            <div className="absolute inset-0 flex translate-y-full flex-col justify-end bg-gradient-to-t from-primary-800 via-primary-700/95 to-primary-600/80 p-4 text-white transition-transform duration-300 ease-out group-hover:translate-y-0">
              <div className="mb-1 flex items-baseline gap-2">
                <p className="font-display text-xl leading-tight">{dog.name}</p>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold leading-4 ${GENDER_BADGE[dog.gender]}`}
                >
                  {GENDER_SYMBOL[dog.gender]} {dog.gender}
                </span>
              </div>
              <p className="mb-2 text-xs font-semibold text-secondary-300">
                {dog.breed} · {dog.age}
              </p>
              <p className="text-xs/5 text-primary-100">{dog.personality}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* Arrow nav */}
      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          onClick={() => scroll('left')}
          disabled={!canLeft}
          aria-label="Voir les chiens précédents"
          className="inline-flex size-10 items-center justify-center rounded-full border border-surface-300 bg-white text-surface-600 shadow-xs transition hover:border-primary-400 hover:text-primary-600 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <svg className="size-4" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 12 6 8l4-4" />
          </svg>
        </button>
        <span className="text-xs text-surface-400 font-medium select-none">Glisser pour voir tous les réguliers</span>
        <button
          onClick={() => scroll('right')}
          disabled={!canRight}
          aria-label="Voir les chiens suivants"
          className="inline-flex size-10 items-center justify-center rounded-full border border-surface-300 bg-white text-surface-600 shadow-xs transition hover:border-primary-400 hover:text-primary-600 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <svg className="size-4" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 4l4 4-4 4" />
          </svg>
        </button>
      </div>
    </div>
  )
}
