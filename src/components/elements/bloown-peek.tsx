'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

type Corner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

/**
 * One hideout per corner. Each entry defines where the copy of Bloown lives and
 * the transforms for her hidden/popped states: hidden pushes her diagonally past
 * her own corner (further top-right for the top-right corner, and so on), shown
 * slides her straight back in without ever fully entering the viewport — the
 * edge-adjacent part of the picture stays clipped past the edges, so she genuinely
 * looks like she is peeking over the corner. From the bottom edge she pops her
 * head up with a playful tilt; from the top edge she hangs upside down, dangling
 * into the viewport.
 */
const CORNERS: Record<Corner, { position: string; hidden: string; shown: string }> = {
  'top-left': {
    position: 'top-0 left-6',
    hidden: 'translate3d(-110%, -135%, 0) rotate(148deg)',
    shown: 'translate3d(0, -14%, 0) rotate(168deg)',
  },
  'top-right': {
    position: 'top-0 right-6',
    hidden: 'translate3d(110%, -135%, 0) rotate(212deg)',
    shown: 'translate3d(0, -14%, 0) rotate(192deg)',
  },
  'bottom-left': {
    position: 'bottom-0 left-6',
    hidden: 'translate3d(-110%, 135%, 0) rotate(24deg)',
    shown: 'translate3d(0, 18%, 0) rotate(-10deg)',
  },
  'bottom-right': {
    position: 'bottom-0 right-6',
    hidden: 'translate3d(110%, 135%, 0) rotate(-24deg)',
    shown: 'translate3d(0, 18%, 0) rotate(10deg)',
  },
}

const SHOW_DELAY_MS = 500 // pause in scrolling before Bloown pops out
const AUTO_HIDE_MS = 2800 // she gets bored and ducks back on her own
const MIN_INTERVAL_MS = 1200 // no back-to-back pops when pausing repeatedly
const MIN_SCROLL_Y = 250 // never pop over the hero

/**
 * Bloown — scroll surprise. Four copies of her wait just beyond the four screen
 * corners; each time the reader pauses mid-scroll, a random one (never the same
 * twice in a row) slides in from beyond its corner, and ducks away as soon as
 * scrolling resumes. One element per corner keeps every in/out animation in place.
 */
export function BloownPeek() {
  const [active, setActive] = useState<Corner | null>(null)
  const stateRef = useRef({ lastCorner: '' as Corner | '', lastPop: 0, active: false, showTimer: 0, hideTimer: 0 })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    function hide() {
      const state = stateRef.current
      window.clearTimeout(state.showTimer)
      if (state.active) {
        state.active = false
        setActive(null)
      }
    }

    function pop() {
      const state = stateRef.current
      const pool = (Object.keys(CORNERS) as Corner[]).filter((c) => c !== state.lastCorner)
      const next = pool[Math.floor(Math.random() * pool.length)]
      state.lastCorner = next
      state.lastPop = Date.now()
      state.active = true
      setActive(next)
      window.clearTimeout(state.hideTimer)
      state.hideTimer = window.setTimeout(hide, AUTO_HIDE_MS)
    }

    function onScroll() {
      const state = stateRef.current
      if (window.scrollY < MIN_SCROLL_Y || state.active) {
        hide()
        return
      }
      // Continuously reset while scrolling: she only pops once the scrolling pauses.
      window.clearTimeout(state.showTimer)
      state.showTimer = window.setTimeout(() => {
        if (!stateRef.current.active && Date.now() - stateRef.current.lastPop > MIN_INTERVAL_MS) pop()
      }, SHOW_DELAY_MS)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(stateRef.current.showTimer)
      window.clearTimeout(stateRef.current.hideTimer)
    }
  }, [])

  return (
    <>
      {(Object.keys(CORNERS) as Corner[]).map((corner) => {
        const style = CORNERS[corner]
        const isActive = corner === active
        return (
          <div
            key={corner}
            aria-hidden="true"
            className={`pointer-events-none fixed z-30 w-64 select-none sm:w-96 ${style.position}`}
            style={{
              transform: isActive ? style.shown : style.hidden,
              opacity: isActive ? 1 : 0,
              transition: 'transform 900ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease',
              willChange: 'transform, opacity',
            }}
          >
            <Image
              src="/img/avatars/bloown_3d.webp"
              alt=""
              width={768}
              height={512}
              preload
              className="w-full drop-shadow-2xl"
            />
          </div>
        )
      })}
    </>
  )
}
