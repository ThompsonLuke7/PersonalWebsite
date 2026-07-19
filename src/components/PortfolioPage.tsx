import { useState, type RefObject } from 'react'
import portrait from '../imports/thompson.4167_2_.jpg'
import resume from '../imports/LukeThompson_Resume.pdf'
import cinematicTransition from '../assets/Cinematic_transition_video_data_…_202607190103.mp4'
import goldenDataGrid from '../assets/Golden_data_grid_traveling_highway_202607190044.mp4'
import robotFinger from '../assets/Robot_finger_touching_mahogany_s…_202607190043.mp4'
import parchmentPage from '../assets/Robot_turning_parchment_page_1080p_202607190044.mp4'
import libraryPatrol from '../assets/Robots_patrolling_mahogany_library_1080p_202607190044.mp4'
import { RoamingBot, TravelingBot } from './RoamingBot'
import ThemeToggle from './ThemeToggle'
import { GITHUB_USERNAME, siteContent, type FeaturedProject } from '../content/siteContent'

export type Repo = {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  topics?: string[]
}

type DisplayProject = Omit<Repo, 'id' | 'html_url' | 'stargazers_count'> & {
  id: number
  html_url?: string
  stargazers_count?: number
}

type RepoStatus = 'idle' | 'loading' | 'loaded' | 'error'

const heroVideos = [
  { src: cinematicTransition, label: 'Cinematic transition' },
  { src: goldenDataGrid, label: 'Golden data grid' },
  { src: robotFinger, label: 'Robot finger interface' },
  { src: parchmentPage, label: 'Parchment page' },
  { src: libraryPatrol, label: 'Robots patrolling the library' },
]

function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.54 1.04 1.54 1.04.9 1.54 2.35 1.1 2.92.84.1-.66.35-1.1.64-1.35-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-2 1.04-2.7-.1-.25-.45-1.28.1-2.67 0 0 .85-.27 2.75 1.03a9.56 9.56 0 0 1 5 0c1.9-1.3 2.75-1.03 2.75-1.03.55 1.39.2 2.42.1 2.67.65.7 1.04 1.6 1.04 2.7 0 3.85-2.34 4.7-4.57 4.95.36.31.68.9.68 1.82v2.7c0 .26.18.57.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  )
}

function RepoCard({ repo, index }: { repo: DisplayProject; index: number }) {
  const content = (
    <>
      <div className="flex items-center justify-between text-[10px] font-mono tracking-[.14em] text-electric">
        <span>0{index + 1} / {repo.language || 'PROJECT'}</span>
        <span className="text-signal">↗</span>
      </div>
      <div className="mt-12">
        <h3 className="text-xl font-semibold tracking-[-.04em] text-cloud">{repo.name.replace(/-/g, ' ')}</h3>
        <p className="mt-3 min-h-12 text-sm leading-6 text-cloud/60">{repo.description}</p>
      </div>
      <div className="mt-7 flex flex-wrap gap-2">
        {(repo.topics?.slice(0, 3) || []).map((tag) => (
          <span key={tag} className="border border-line px-2 py-1 font-mono text-[9px] text-cloud/60">{tag}</span>
        ))}
      </div>
    </>
  )

  const className = 'card-lift group block border border-line bg-panel p-5 transition hover:-translate-y-1 hover:border-signal/70 hover:bg-[color-mix(in_srgb,var(--color-signal)_7%,var(--color-panel))]'
  return repo.html_url ? <a href={repo.html_url} target="_blank" rel="noreferrer" className={className}>{content}</a> : <article className="card-lift border border-line bg-panel p-5">{content}</article>
}

function Header() {
  const { nav } = siteContent
  return (
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 lg:px-8">
      <a href="#top" className="flex items-center gap-3 text-base font-semibold tracking-[-.04em]">
        <span className="grid h-9 w-9 place-items-center border border-signal text-signal text-sm">LT</span>
        {nav.name}
      </a>
      <div className="hidden gap-8 font-mono text-xs tracking-[.12em] text-cloud/70 md:flex">
        {nav.links.map((link) => <a key={link.href} href={link.href} className="nav-link hover:text-signal">{link.label}</a>)}
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <a href={resume} download="LukeThompson_Resume.pdf" className="border border-line px-4 py-2.5 font-mono text-xs tracking-[.1em] hover:border-signal hover:text-signal">{nav.resumeLabel}</a>
      </div>
    </nav>
  )
}

function HeroVideoBackground() {
  const [activeVideo, setActiveVideo] = useState(0)
  const [videoUnavailable, setVideoUnavailable] = useState(false)
  const video = heroVideos[activeVideo]

  if (videoUnavailable) return null

  return (
    <div className="hero-video-layer absolute inset-0" aria-hidden="true">
      <video
        key={video.src}
        className="hero-video absolute inset-0 h-full w-full object-cover"
        src={video.src}
        autoPlay
        muted
        playsInline
        preload="metadata"
        onEnded={() => setActiveVideo((current) => (current + 1) % heroVideos.length)}
        onError={() => setVideoUnavailable(true)}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,11,20,.96)_0%,rgba(7,11,20,.7)_47%,rgba(7,11,20,.82)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,20,.32)_0%,rgba(7,11,20,.18)_48%,rgba(7,11,20,1)_100%)]" />
    </div>
  )
}

function Hero({ heroContentRef, focusCardRef }: { heroContentRef: RefObject<HTMLDivElement | null>; focusCardRef: RefObject<HTMLDivElement | null> }) {
  const { hero, focus } = siteContent
  return (
    <div className="cyber-grid relative isolate overflow-hidden">
      <HeroVideoBackground />
      <div className="relative z-10">
        <Header />
        <section id="top" className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-20 lg:grid-cols-[1.3fr_.7fr] lg:px-8 lg:pb-28 lg:pt-28">
          <div className="sr-only">{hero.screenReaderDescription}</div>
          <div ref={heroContentRef} className="relative animate-rise">
            <div className="mb-8 flex items-center gap-3 font-mono text-[11px] tracking-[.14em] text-signal"><span className="pulse-dot h-2 w-2 rounded-full bg-signal" />{hero.availability}</div>
            <h1 className="max-w-3xl text-5xl font-extrabold leading-[.95] tracking-[-.065em] text-cloud sm:text-7xl">{hero.headingLead} <span className="text-glow-gradient">{hero.headingAccent}</span></h1>
            <p className="mt-8 max-w-xl text-base leading-7 text-cloud/65">
              {hero.description.beforeInformation}
              <span className="text-glow-gradient font-semibold">{hero.description.information}</span>
              {hero.description.betweenHighlights}
              <span className="text-glow-gradient font-semibold">{hero.description.llms}</span>
              {hero.description.afterLlms}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#work" className="bg-signal px-5 py-3 text-xs font-bold tracking-[.04em] text-night hover:bg-cloud">{hero.viewProjects}</a>
              <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noreferrer" className="button-glow inline-flex items-center gap-2 border border-line px-5 py-3 text-xs font-semibold hover:border-electric"><GitHubMark />{hero.github}</a>
              <a href={resume} download="LukeThompson_Resume.pdf" className="inline-flex items-center gap-2 border border-line px-5 py-3 text-xs font-semibold hover:border-signal hover:text-signal">{hero.resume}</a>
            </div>
          </div>
          <div className="relative border border-line bg-panel/90 p-7 backdrop-blur-[2px]">
            <div ref={focusCardRef} className="relative -mx-7 -mt-7 h-14 overflow-hidden border-b border-line"><RoamingBot variant="sitter" containerRef={focusCardRef} size={24} padding={8} /><div className="absolute inset-x-0 top-0 h-px scanline" /></div>
            <p className="mt-6 font-mono text-xs tracking-[.14em] text-cloud/45">{focus.label}</p>
            <div className="my-6 h-px bg-line" />
            <div className="space-y-7">{focus.items.map((item) => <div key={item.title}><p className="text-base font-semibold">{item.title}</p><p className="mt-2 text-sm leading-6 text-cloud/60">{item.description}</p></div>)}</div>
            <div className="mt-10 flex justify-between border-t border-line pt-4 font-mono text-[10px] tracking-[.1em] text-cloud/45"><span>{focus.location}</span><span>{focus.availability}</span></div>
          </div>
        </section>
      </div>
    </div>
  )
}

function SelectedWork({ workRef, projects, repoStatus }: { workRef: RefObject<HTMLElement | null>; projects: DisplayProject[]; repoStatus: RepoStatus }) {
  const { work } = siteContent
  return (
    <section id="work" ref={workRef} className="relative border-y border-line bg-[color-mix(in_srgb,var(--color-night)_94%,var(--color-electric))]">
      <div className="reveal mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div><p className="font-mono text-[10px] tracking-[.14em] text-signal">{work.eyebrow}</p><h2 className="mt-3 text-3xl font-bold tracking-[-.05em] sm:text-4xl">{work.heading}</h2></div>
          {GITHUB_USERNAME && <a href={`https://github.com/${GITHUB_USERNAME}`} className="font-mono text-[10px] tracking-[.1em] text-electric hover:text-signal">{work.viewAll}</a>}
        </div>
        <div className="grid gap-4 md:grid-cols-3">{projects.slice(0, 6).map((repo, index) => <RepoCard key={repo.id} repo={repo} index={index} />)}</div>
        {repoStatus === 'loading' && <p className="mt-5 font-mono text-[10px] tracking-[.1em] text-electric">{work.syncing}</p>}
        {repoStatus === 'error' && <p className="mt-5 font-mono text-[10px] tracking-[.1em] text-[#ff9c91]">{work.unavailable}</p>}
        {!GITHUB_USERNAME && <p className="mt-5 font-mono text-[10px] tracking-[.08em] text-cloud/40">{work.noUsername}</p>}
      </div>
    </section>
  )
}

function AboutSection() {
  const { about } = siteContent
  return (
    <section id="about" className="reveal mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[.7fr_1.3fr] lg:px-8">
      <div>
        <p className="font-mono text-[10px] tracking-[.14em] text-signal">{about.eyebrow}</p>
        <div className="portrait-frame mt-6 aspect-square max-w-sm border border-line bg-panel p-2"><div className="relative h-full overflow-hidden"><img src={portrait} alt={about.portraitAlt} className="h-full w-full object-cover object-[center_18%]" /><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent px-4 pb-4 pt-16"><span className="font-mono text-[10px] tracking-[.15em] text-white/90">{about.portraitCaption}</span></div></div></div>
      </div>
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold leading-tight tracking-[-.055em] sm:text-5xl">{about.heading}</h2>
        <p className="mt-7 text-base leading-7 text-cloud/65">{about.description}</p>
        <div className="mt-10 grid border-t border-line sm:grid-cols-3">{about.skills.map((skill) => <div key={skill.title} className="border-b border-line py-6 sm:border-b-0 sm:pr-6"><p className="font-mono text-[10px] tracking-[.12em] text-electric">{skill.title}</p><p className="mt-3 text-sm leading-6 text-cloud/65">{skill.detail}</p></div>)}</div>
      </div>
    </section>
  )
}

function ContactFooter({ footerRef, copied, copyEmail }: { footerRef: RefObject<HTMLElement | null>; copied: boolean; copyEmail: () => void }) {
  const { contact } = siteContent
  return (
    <footer id="contact" ref={footerRef} className="relative border-t border-line bg-panel">
      <RoamingBot variant="scanner" containerRef={footerRef} size={28} />
      <div className="reveal mx-auto flex max-w-6xl flex-col justify-between gap-12 px-6 py-16 lg:flex-row lg:items-end lg:px-8">
        <div><p className="font-mono text-[10px] tracking-[.14em] text-signal">{contact.eyebrow}</p><h2 className="mt-4 max-w-2xl text-4xl font-bold leading-[.98] tracking-[-.06em] sm:text-6xl">{contact.heading}</h2></div>
        <div className="flex flex-col gap-3">
          <button onClick={copyEmail} className="bg-signal px-5 py-4 text-left font-mono text-[11px] font-medium tracking-[.08em] text-night hover:bg-cloud">{copied ? contact.emailCopied : contact.email} ↗</button>
          <div className="flex gap-5 font-mono text-[10px] tracking-[.1em] text-cloud/60">{contact.links.map((link) => link.href === 'resume' ? <a key={link.label} href={resume} download="LukeThompson_Resume.pdf" className="hover:text-signal">{link.label}</a> : <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="hover:text-signal">{link.label}</a>)}</div>
        </div>
      </div>
    </footer>
  )
}

export default function PortfolioPage({ mainRef, heroContentRef, focusCardRef, workRef, footerRef, projects, repoStatus, copied, copyEmail }: {
  mainRef: RefObject<HTMLElement | null>
  heroContentRef: RefObject<HTMLDivElement | null>
  focusCardRef: RefObject<HTMLDivElement | null>
  workRef: RefObject<HTMLElement | null>
  footerRef: RefObject<HTMLElement | null>
  projects: DisplayProject[]
  repoStatus: RepoStatus
  copied: boolean
  copyEmail: () => void
}) {
  return (
    <main ref={mainRef} className="relative min-h-screen bg-night text-cloud">
      <TravelingBot mainRef={mainRef} homeRef={heroContentRef} destinationRef={workRef} size={34} />
      <Hero heroContentRef={heroContentRef} focusCardRef={focusCardRef} />
      <SelectedWork workRef={workRef} projects={projects} repoStatus={repoStatus} />
      <AboutSection />
      <ContactFooter footerRef={footerRef} copied={copied} copyEmail={copyEmail} />
    </main>
  )
}

export function featuredToDisplayProject(project: FeaturedProject, index: number): DisplayProject {
  return { id: index, name: project.name, description: project.description, html_url: undefined, language: project.category, stargazers_count: 0, topics: project.stack }
}
