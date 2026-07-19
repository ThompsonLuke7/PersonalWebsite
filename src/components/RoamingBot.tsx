import { useEffect, useRef, useState, type RefObject } from 'react'
import PixelBot from './PixelBot'

type Variant = 'walker' | 'sitter' | 'scanner'
type Pos = { x: number; y: number }

function randomIn(min: number, max: number) {
  return min + Math.random() * (max - min)
}

function reducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function boundsOf(el: HTMLElement, root: HTMLElement) {
  const elRect = el.getBoundingClientRect()
  const rootRect = root.getBoundingClientRect()
  return { left: elRect.left - rootRect.left, top: elRect.top - rootRect.top, width: elRect.width, height: elRect.height }
}

function pickPoint(bounds: { left: number; top: number; width: number; height: number }, size: number, padding: number): Pos {
  const maxX = Math.max(padding, bounds.width - padding - size)
  const maxY = Math.max(padding, bounds.height - padding - size)
  return { x: bounds.left + randomIn(padding, maxX), y: bounds.top + randomIn(padding, maxY) }
}

function pickInitialPoint(bounds: { left: number; top: number; width: number; height: number }, size: number, padding: number, startInSky: boolean): Pos {
  if (!startInSky) return pickPoint(bounds, size, padding)
  const maxX = Math.max(padding, bounds.width - padding - size)
  const skyHeight = Math.max(padding, Math.min(bounds.height - padding - size, 110))
  return { x: bounds.left + randomIn(padding, maxX), y: bounds.top + randomIn(padding, skyHeight) }
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function pickNearbyPoint(bounds: { left: number; top: number; width: number; height: number }, size: number, padding: number, current?: Pos): Pos {
  if (!current) return pickPoint(bounds, size, padding)
  const minX = bounds.left + padding
  const maxX = Math.max(minX, bounds.left + bounds.width - padding - size)
  const minY = bounds.top + padding
  const maxY = Math.max(minY, bounds.top + bounds.height - padding - size)
  const horizontalDrift = Math.max(60, Math.min(220, bounds.width * .22))
  const verticalDrift = Math.max(30, Math.min(100, bounds.height * .2))
  return {
    x: clamp(current.x + randomIn(-horizontalDrift, horizontalDrift), minX, maxX),
    y: clamp(current.y + randomIn(-verticalDrift, verticalDrift), minY, maxY),
  }
}

/** A bot that wanders freely (with occasional little hops) inside its parent container. */
export function RoamingBot({
  variant,
  containerRef,
  size = 30,
  padding = 14,
  startInSky = false,
  className = '',
}: {
  variant: Variant
  containerRef: RefObject<HTMLElement | null>
  size?: number
  padding?: number
  startInSky?: boolean
  className?: string
}) {
  const [pos, setPos] = useState<Pos | null>(null)
  const [facing, setFacing] = useState<1 | -1>(1)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    // RoamingBot is rendered as a direct child of its positioned container,
    // so it roams relative to that container's own content box (0,0 origin).
    const selfBounds = () => ({ left: 0, top: 0, width: container.clientWidth, height: container.clientHeight })
    const settle = () => setPos((prev) => prev ?? pickInitialPoint(selfBounds(), size, padding, startInSky))
    settle()
    if (reducedMotion()) return

    const clearTimers = () => { timers.current.forEach((t) => window.clearTimeout(t)); timers.current = [] }

    const fly = () => {
      setPos((prev) => {
        const next = pickNearbyPoint(selfBounds(), size, padding, prev ?? undefined)
        if (prev) setFacing(next.x >= prev.x ? 1 : -1)
        return next
      })
      timers.current.push(window.setTimeout(fly, randomIn(7600, 9200)))
    }
    timers.current.push(window.setTimeout(fly, randomIn(1800, 3000)))
    return clearTimers
  }, [containerRef, size, padding, startInSky])

  if (!pos) return null

  return (
    <span className={`bot-roam ${className}`} style={{ left: pos.x, top: pos.y, transition: 'left 8.2s linear, top 8.2s linear' }}>
      <span className="bot-flight">
      <span style={{ display: 'inline-block', transform: `scaleX(${facing})` }}>
        <PixelBot variant={variant} size={size} animated flying />
      </span>
      </span>
    </span>
  )
}

/**
 * The walker robot stays in the lower work section and roams there as the
 * page reaches its midpoint. It never returns to the hero/video area.
 */
export function TravelingBot({
  mainRef,
  homeRef,
  destinationRef,
  size = 34,
}: {
  mainRef: RefObject<HTMLElement | null>
  homeRef: RefObject<HTMLElement | null>
  destinationRef: RefObject<HTMLElement | null>
  size?: number
}) {
  const [phase, setPhase] = useState<'home' | 'gone'>('home')
  const [pos, setPos] = useState<Pos | null>(null)
  const [facing, setFacing] = useState<1 | -1>(1)
  const timers = useRef<number[]>([])
  const padding = 16

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const fraction = scrollable > 0 ? window.scrollY / scrollable : 0
      if (fraction > 0.48) setPhase('gone')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const root = mainRef.current
    const home = homeRef.current
    if (!root || !home) return
    setPos((prev) => prev ?? pickPoint(boundsOf(home, root), size, padding))
  }, [mainRef, homeRef, size])

  useEffect(() => {
    if (phase !== 'gone' || reducedMotion()) return
    const root = mainRef.current
    const dest = destinationRef.current
    if (!root || !dest) return

    const clearTimers = () => { timers.current.forEach((t) => window.clearTimeout(t)); timers.current = [] }
    const fly = () => {
      setPos((prev) => {
        const next = pickNearbyPoint(boundsOf(dest, root), size, padding, prev ?? undefined)
        if (prev) setFacing(next.x >= prev.x ? 1 : -1)
        return next
      })
      timers.current.push(window.setTimeout(fly, randomIn(7600, 9200)))
    }
    timers.current.push(window.setTimeout(fly, randomIn(1800, 3000)))
    return clearTimers
  }, [phase, mainRef, destinationRef, size])

  if (!pos) return null

  return (
    <span
      className="bot-roam"
      style={{
        left: pos.x,
        top: pos.y,
        transition: 'left 8.2s linear, top 8.2s linear',
      }}
    >
      <span className="bot-flight">
      <span style={{ display: 'inline-block', transform: `scaleX(${facing})` }}>
        <PixelBot variant="walker" size={size} animated flying />
      </span>
      </span>
    </span>
  )
}
