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

/** A bot that wanders freely (with occasional little hops) inside its parent container. */
export function RoamingBot({
  variant,
  containerRef,
  size = 30,
  padding = 14,
  className = '',
}: {
  variant: Variant
  containerRef: RefObject<HTMLElement | null>
  size?: number
  padding?: number
  className?: string
}) {
  const [pos, setPos] = useState<Pos | null>(null)
  const [facing, setFacing] = useState<1 | -1>(1)
  const [moving, setMoving] = useState(false)
  const [jumping, setJumping] = useState(false)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    // RoamingBot is rendered as a direct child of its positioned container,
    // so it roams relative to that container's own content box (0,0 origin).
    const selfBounds = () => ({ left: 0, top: 0, width: container.clientWidth, height: container.clientHeight })
    const settle = () => setPos((prev) => prev ?? pickPoint(selfBounds(), size, padding))
    settle()
    if (reducedMotion()) return

    const clearTimers = () => { timers.current.forEach((t) => window.clearTimeout(t)); timers.current = [] }

    const hop = () => {
      const next = pickPoint(selfBounds(), size, padding)
      setPos((prev) => { if (prev) setFacing(next.x >= prev.x ? 1 : -1); return next })
      setMoving(true)
      setJumping(true)
      timers.current.push(window.setTimeout(() => setJumping(false), 620))
      timers.current.push(window.setTimeout(() => setMoving(false), 1250))
      timers.current.push(window.setTimeout(hop, randomIn(2200, 4400)))
    }
    timers.current.push(window.setTimeout(hop, randomIn(1200, 2600)))
    return clearTimers
  }, [containerRef, size, padding])

  if (!pos) return null

  return (
    <span className={`bot-roam ${className}`} style={{ left: pos.x, top: pos.y, transition: 'left 2.2s ease-in-out, top 2.2s ease-in-out' }}>
      <span style={{ display: 'inline-block', transform: `scaleX(${facing})` }}>
        <span className={`bot-hop-wrap${jumping ? ' is-jumping' : ''}`}>
          <PixelBot variant={variant} size={size} animated={moving} />
        </span>
      </span>
    </span>
  )
}

/**
 * The walker robot: idles near the hero, then once the page is scrolled past
 * its midpoint, jumps down into the "recent builds" section and roams there
 * for good (one-way trip, never returns).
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
  const [moving, setMoving] = useState(false)
  const [jumping, setJumping] = useState(false)
  const [bigJump, setBigJump] = useState(false)
  const phaseRef = useRef(phase)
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
    const wasHome = phaseRef.current === 'home'
    phaseRef.current = phase
    const root = mainRef.current
    const dest = destinationRef.current
    if (phase !== 'gone' || !wasHome || !root || !dest) return

    const target = pickPoint(boundsOf(dest, root), size, padding)
    setPos((prev) => { if (prev) setFacing(target.x >= prev.x ? 1 : -1); return target })
    if (reducedMotion()) return
    setBigJump(true)
    setMoving(true)
    window.setTimeout(() => setBigJump(false), 1150)
    window.setTimeout(() => setMoving(false), 1300)
  }, [phase, mainRef, destinationRef, size])

  useEffect(() => {
    if (phase !== 'gone' || reducedMotion()) return
    const root = mainRef.current
    const dest = destinationRef.current
    if (!root || !dest) return

    const clearTimers = () => { timers.current.forEach((t) => window.clearTimeout(t)); timers.current = [] }
    const roam = () => {
      const next = pickPoint(boundsOf(dest, root), size, padding)
      setPos((prev) => { if (prev) setFacing(next.x >= prev.x ? 1 : -1); return next })
      setMoving(true)
      setJumping(true)
      timers.current.push(window.setTimeout(() => setJumping(false), 620))
      timers.current.push(window.setTimeout(() => setMoving(false), 1250))
      timers.current.push(window.setTimeout(roam, randomIn(2400, 4800)))
    }
    timers.current.push(window.setTimeout(roam, randomIn(1800, 2600)))
    return clearTimers
  }, [phase, mainRef, destinationRef, size])

  if (!pos) return null

  return (
    <span
      className="bot-roam"
      style={{
        left: pos.x,
        top: pos.y,
        transition: bigJump
          ? 'left 1.1s cubic-bezier(.22,1,.36,1), top 1.1s cubic-bezier(.22,1,.36,1)'
          : 'left 2.4s ease-in-out, top 2.4s ease-in-out',
      }}
    >
      <span style={{ display: 'inline-block', transform: `scaleX(${facing})` }}>
        <span className={`bot-hop-wrap${bigJump ? ' is-big-jump' : jumping ? ' is-jumping' : ''}`}>
          <PixelBot variant="walker" size={size} animated={moving} />
        </span>
      </span>
    </span>
  )
}
