import { useEffect, useRef, useState, type RefObject } from 'react'
import blueJetpackSprite from '../assets/blue-jetpack-sprite-normalized.png'
import blueWalkSprite from '../assets/blue-walk-sprite-normalized.png'
import redJetpackSprite from '../assets/red-jetpack-sprite-normalized.png'
import redWalkSprite from '../assets/red-walk-sprite-normalized.png'

type BotColor = 'blue' | 'red'
type BotMode = 'flight' | 'landing' | 'walk'
type Pos = { x: number; y: number }
type Bounds = { left: number; top: number; width: number; height: number }
type Landing = { point: Pos; surface: Bounds | null }

const spriteSheets = {
  blue: { flight: blueJetpackSprite, walk: blueWalkSprite },
  red: { flight: redJetpackSprite, walk: redWalkSprite },
} as const

function randomIn(min: number, max: number) {
  return min + Math.random() * (max - min)
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function reducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function limits(bounds: Bounds, size: number, padding: number) {
  const minX = bounds.left + padding
  const minY = bounds.top + padding
  return {
    minX,
    minY,
    maxX: Math.max(minX, bounds.left + bounds.width - padding - size),
    maxY: Math.max(minY, bounds.top + bounds.height - padding - size),
  }
}

function getSurfaceBounds(container: HTMLElement, selector: string): Bounds[] {
  const containerRect = container.getBoundingClientRect()
  return Array.from(container.querySelectorAll<HTMLElement>(selector))
    .map((element) => {
      const rect = element.getBoundingClientRect()
      return { left: rect.left - containerRect.left, top: rect.top - containerRect.top, width: rect.width, height: rect.height }
    })
    .filter((surface) => surface.width > 36 && surface.height > 0)
}

function pickFlightPoint(bounds: Bounds, size: number, padding: number, current?: Pos): Pos {
  const { minX, minY, maxX, maxY } = limits(bounds, size, padding)
  const flightMaxY = Math.max(minY, Math.min(maxY, bounds.top + bounds.height * .56))
  if (!current) return { x: randomIn(minX, maxX), y: randomIn(minY, flightMaxY) }

  const horizontalDrift = Math.max(140, Math.min(340, bounds.width * .3))
  const verticalDrift = Math.max(80, Math.min(180, bounds.height * .25))
  return {
    x: clamp(current.x + randomIn(-horizontalDrift, horizontalDrift), minX, maxX),
    y: clamp(current.y + randomIn(-verticalDrift, verticalDrift), minY, flightMaxY),
  }
}

function pickLandingPoint(bounds: Bounds, size: number, padding: number, surfaces: Bounds[], current?: Pos): Landing {
  const { minX, minY, maxX, maxY } = limits(bounds, size, padding)
  const surface = surfaces.length ? surfaces[Math.floor(Math.random() * surfaces.length)] : null
  if (surface) {
    const footOffset = size * .8
    const surfaceMinX = Math.max(minX, surface.left - size * .08)
    const surfaceMaxX = Math.max(surfaceMinX, Math.min(maxX, surface.left + surface.width - size * .72))
    const x = current ? clamp(current.x + randomIn(-105, 105), surfaceMinX, surfaceMaxX) : randomIn(surfaceMinX, surfaceMaxX)
    return { point: { x, y: clamp(surface.top - footOffset, minY, maxY) }, surface }
  }
  const groundMinY = Math.max(minY, Math.min(maxY, bounds.top + bounds.height * .67))
  const x = current ? clamp(current.x + randomIn(-100, 100), minX, maxX) : randomIn(minX, maxX)
  return { point: { x, y: randomIn(groundMinY, maxY) }, surface: null }
}

function pickWalkPoint(bounds: Bounds, size: number, padding: number, current: Pos, surface: Bounds | null): Pos | null {
  const { minX, maxX } = limits(bounds, size, padding)
  const surfaceMinX = surface ? Math.max(minX, surface.left - size * .08) : minX
  const surfaceMaxX = surface ? Math.max(surfaceMinX, Math.min(maxX, surface.left + surface.width - size * .72)) : maxX
  const width = surfaceMaxX - surfaceMinX
  const minimumStep = Math.min(120, width * .55)
  const maximumStep = Math.min(240, width * .92)
  const availableLeft = current.x - surfaceMinX
  const availableRight = surfaceMaxX - current.x
  const directions = [
    ...(availableLeft >= minimumStep ? [-1] : []),
    ...(availableRight >= minimumStep ? [1] : []),
  ]

  if (minimumStep < 48 || !directions.length) return null
  const direction = directions[Math.floor(Math.random() * directions.length)]
  const available = direction === -1 ? availableLeft : availableRight
  const distance = randomIn(minimumStep, Math.min(maximumStep, available))
  return { x: current.x + direction * distance, y: current.y }
}

/** A sprite-sheet robot that alternates between jetpack flight and short walks. */
export function RoamingBot({
  color,
  containerRef,
  size = 128,
  padding = 20,
  walkSurfaceSelector = '[data-bot-surface]',
  className = '',
}: {
  color: BotColor
  containerRef: RefObject<HTMLElement | null>
  size?: number
  padding?: number
  walkSurfaceSelector?: string
  className?: string
}) {
  const [pos, setPos] = useState<Pos | null>(null)
  const [mode, setMode] = useState<BotMode>('flight')
  const [facing, setFacing] = useState<1 | -1>(1)
  const [walkDuration, setWalkDuration] = useState<number | null>(null)
  const posRef = useRef<Pos | null>(null)
  const walkSurfaceRef = useRef<Bounds | null>(null)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const bounds = (): Bounds => ({ left: 0, top: 0, width: container.clientWidth, height: container.clientHeight })
    const surfaces = () => getSurfaceBounds(container, walkSurfaceSelector)
    const clearTimers = () => { timers.current.forEach((timer) => window.clearTimeout(timer)); timers.current = [] }
    const moveTo = (next: Pos, nextMode: BotMode) => {
      const previous = posRef.current
      posRef.current = next
      setPos((current) => {
        const reference = previous ?? current
        if (reference) setFacing(next.x >= reference.x ? 1 : -1)
        return next
      })
      setMode(nextMode)
    }
    const schedule = (callback: () => void, delay: number) => timers.current.push(window.setTimeout(callback, delay))

    moveTo(pickFlightPoint(bounds(), size, padding), 'flight')
    if (reducedMotion()) return clearTimers

    const beginFlight = () => {
      walkSurfaceRef.current = null
      setWalkDuration(null)
      moveTo(pickFlightPoint(bounds(), size, padding, posRef.current ?? undefined), 'flight')
      schedule(land, randomIn(12200, 14400))
    }
    const walk = (stepsRemaining: number) => {
      const current = posRef.current
      const next = current ? pickWalkPoint(bounds(), size, padding, current, walkSurfaceRef.current) : null
      if (!current || !next) {
        setWalkDuration(null)
        schedule(beginFlight, randomIn(1200, 1800))
        return
      }

      const distance = Math.abs(next.x - current.x)
      const duration = Math.min(Math.max(distance / 68, 1.25), 3.5)
      setWalkDuration(duration)
      moveTo(next, 'walk')
      schedule(() => setWalkDuration(null), duration * 1000)

      const nextStepDelay = duration * 1000 + randomIn(500, 800)
      if (stepsRemaining > 1) schedule(() => walk(stepsRemaining - 1), nextStepDelay)
      else schedule(beginFlight, nextStepDelay + randomIn(900, 1500))
    }
    const land = () => {
      const landing = pickLandingPoint(bounds(), size, padding, surfaces(), posRef.current ?? undefined)
      walkSurfaceRef.current = landing.surface
      setWalkDuration(null)
      moveTo(landing.point, 'landing')
      schedule(() => walk(4), 1800)
    }

    schedule(beginFlight, randomIn(1600, 2600))
    return clearTimers
  }, [color, containerRef, padding, size, walkSurfaceSelector])

  if (!pos) return null

  const sheet = mode === 'walk' ? spriteSheets[color].walk : spriteSheets[color].flight
  const transition = mode === 'flight'
    ? 'left 10.5s cubic-bezier(.22,.61,.36,1), top 10.5s cubic-bezier(.22,.61,.36,1)'
    : mode === 'landing'
      ? 'left 1.8s cubic-bezier(.22,.61,.36,1), top 1.8s cubic-bezier(.22,.61,.36,1)'
      : `left ${walkDuration ?? 0}s linear, top ${walkDuration ?? 0}s linear`

  return (
    <span className={`sprite-bot sprite-bot--${color} sprite-bot--${mode} ${className}`} style={{ left: pos.x, top: pos.y, width: size, height: size, transition }} aria-hidden="true">
      <span className="sprite-bot__frame" style={{ backgroundImage: `url(${sheet})`, transform: `scaleX(${facing})`, animation: walkDuration ? `sprite-walk-frames ${walkDuration}s linear 1` : undefined }} />
    </span>
  )
}
