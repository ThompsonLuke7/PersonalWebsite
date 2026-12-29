export type Domain = {
  /** Shown huge on the plate. Eight characters or fewer fits best. */
  name: string
  /** Shown as the address, so people know where the link goes. */
  address: string
  href: string
  description: string
  action: string
  /** True when the site sits behind a Cloudflare Access login. */
  signIn: boolean
  /** Plate paint, body text and name colour. */
  paint: string
  ink: string
  accent: string
}

// The home page is built from this list, top to bottom. Add an entry to add a plate.
export const domains: Domain[] = [
  {
    name: 'Research',
    address: 'research.cynolycus.net',
    href: 'https://research.cynolycus.net/',
    description: 'Market research from the CynolycusBot project. Short interactive articles, and the full papers behind them.',
    action: 'Read the research',
    signIn: false,
    paint: '#ffffff',
    ink: '#0b0f14',
    accent: '#c01427',
  },
  {
    name: 'Trading',
    address: 'trading.cynolycus.net',
    href: 'https://trading.cynolycus.net/',
    description: 'The live dashboard for my trading system.',
    action: 'Open the dashboard',
    signIn: true,
    paint: '#f0b04f',
    ink: '#08131f',
    accent: '#08131f',
  },
  {
    name: 'Gallery',
    address: 'gallery.cynolycus.net',
    href: 'https://gallery.cynolycus.net/',
    description: 'My private gallery.',
    action: 'Open the gallery',
    signIn: true,
    paint: '#a81a29',
    ink: '#ffffff',
    accent: '#ffffff',
  },
  {
    name: 'About me',
    address: 'cynolycus.net/about-me',
    href: '/about-me',
    description: "I'm Luke, a machine learning engineer in Cincinnati. My work, background, and resume are here.",
    action: 'Meet Luke',
    signIn: false,
    paint: '#070b14',
    ink: '#e9efff',
    accent: '#7cf5c9',
  },
]
