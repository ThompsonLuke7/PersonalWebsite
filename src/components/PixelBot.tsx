import type { ReactNode } from 'react'

// Pixel-art robots. Grid legend:
// G = base shell, L = highlight, D = dark metal, V = visor plate, E = eye (blinks), A = antenna tip (pings), . = empty

type Palette = { base: string; light: string; dark: string; visor: string; eye: string }

const PALETTES: Record<'walker' | 'sitter' | 'scanner', Palette> = {
  walker: { base: '#7cf5c9', light: '#c9ffe9', dark: '#1b2a44', visor: '#0a1830', eye: '#eafff5' },
  sitter: { base: '#7cf5c9', light: '#c9ffe9', dark: '#1b2a44', visor: '#0a1830', eye: '#eafff5' },
  scanner: { base: '#83a7ff', light: '#d2ddff', dark: '#1b2a44', visor: '#0a1830', eye: '#eaf0ff' },
}

type Rows = string[]

const HEAD = [
  '.....A.....',
  '.....D.....',
  '...LGGGL...',
  '..GVVVVVG..',
  '..GVE.EVG..',
  '..GVVVVVG..',
  '..GGGGGGG..',
  '....DDD....',
  '.GDDDDDDDG.',
  '.GDLLLLLDG.',
  '.GDDDDDDDG.',
  '..GGDDDGG..',
]

const LEGS_WIDE = ['.GG.....GG.', '.GG.....GG.', 'GGG.....GGG']
const LEGS_NARROW = ['...GG.GG...', '...GG.GG...', '..GGG.GGG..']
const LEGS_SHUFFLE = ['...GG.GG...', '..GG...GG..', '..GGG.GGG..']

const WALKER_A: Rows = [...HEAD, ...LEGS_WIDE]
const WALKER_B: Rows = [...HEAD, ...LEGS_NARROW]
const SITTER_A: Rows = [...HEAD, ...LEGS_NARROW]
const SITTER_B: Rows = [...HEAD, ...LEGS_SHUFFLE]
const SCANNER_A: Rows = [...HEAD, ...LEGS_WIDE]
const SCANNER_B: Rows = [...HEAD, ...LEGS_NARROW]

const FLYING_A: Rows = [
  '........A........',
  '........D........',
  '......LGGGG......',
  '.....GVVVVVG.....',
  '.....GVEVVVG.....',
  '.....GVVVVVG.....',
  '......GGGG.......',
  '....GGLLGG.......',
  '....GGDDGG.......',
  '....GGLLGG.......',
  '.....GGGGG.......',
  '.....G...G.......',
  '....GG...GG......',
  '....GG...GG......',
  '.....G...G.......',
  '.....G...G.......',
]
const FLYING_B: Rows = [
  ...FLYING_A.slice(0, 12),
  '....GG..GG......',
  '....GG...G......',
  '.....G...G......',
  '.....G...G......',
]

const VARIANTS = {
  walker: { frames: [WALKER_A, WALKER_B], palette: PALETTES.walker, beam: false },
  sitter: { frames: [SITTER_A, SITTER_B], palette: PALETTES.sitter, beam: false },
  scanner: { frames: [SCANNER_A, SCANNER_B], palette: PALETTES.scanner, beam: true },
} as const

function Frame({ rows, palette, frameClass }: { rows: Rows; palette: Palette; frameClass: string }) {
  const body: ReactNode[] = []
  const eyes: ReactNode[] = []
  const antenna: ReactNode[] = []
  const fillFor: Record<string, string> = { G: palette.base, L: palette.light, D: palette.dark, V: palette.visor }
  rows.forEach((row, y) => {
    row.split('').forEach((ch, x) => {
      if (ch === '.') return
      if (ch === 'A') {
        antenna.push(<rect key={`a${x}-${y}`} x={x} y={y} width={1} height={1} fill={palette.base} />)
        return
      }
      if (ch === 'E') {
        body.push(<rect key={`b${x}-${y}`} x={x} y={y} width={1} height={1} fill={palette.visor} />)
        eyes.push(<rect key={`e${x}-${y}`} x={x} y={y} width={1} height={1} fill={palette.eye} />)
        return
      }
      body.push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fillFor[ch]} />)
    })
  })
  return (
    <g className={frameClass}>
      {body}
      <g className="eyes">{eyes}</g>
      <g className="antenna-tip">{antenna}</g>
    </g>
  )
}

export default function PixelBot({
  variant,
  size = 32,
  animated = true,
  flying = false,
  className = '',
}: {
  variant: keyof typeof VARIANTS
  size?: number
  animated?: boolean
  flying?: boolean
  className?: string
}) {
  const { palette, beam } = VARIANTS[variant]
  const frames = flying ? [FLYING_A, FLYING_B] : VARIANTS[variant].frames
  const rowCount = frames[0].length
  const cols = frames[0][0].length
  return (
    <span className={`bot ${animated ? 'bot-anim' : 'bot-idle'} ${className}`} aria-hidden="true">
      <svg width={size} height={(size / cols) * rowCount} viewBox={`0 0 ${cols} ${rowCount}`} shapeRendering="crispEdges" style={{ overflow: 'visible' }}>
        {flying && (
          <g className="jetpack-rig">
            <rect x="1" y="7" width="2" height="5" fill={palette.dark} />
            <rect x="1" y="7" width="1" height="4" fill={palette.light} />
            <rect x="3" y="8" width="1" height="3" fill={palette.base} />
            <g className="jetpack-flame">
              <rect x="1" y="12" width="2" height="2" fill={palette.base} />
              <rect x="1.5" y="14" width="1" height="2" fill={palette.light} />
            </g>
          </g>
        )}
        <Frame rows={frames[0]} palette={palette} frameClass="frame-a" />
        <Frame rows={frames[1]} palette={palette} frameClass="frame-b" />
        {beam && (
          <g className="scan-beam" opacity={0}>
            <polygon points={`9,4 ${cols + 7},2 ${cols + 7},7`} fill={palette.base} opacity={0.24} />
          </g>
        )}
      </svg>
    </span>
  )
}
