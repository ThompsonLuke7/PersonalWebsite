import { useState } from 'react'
import portrait from '../imports/luke-portrait.webp'
import resume from '../imports/LukeThompson_Resume.pdf'
import ThemeToggle from './ThemeToggle'
import { siteContent as content } from '../content/siteContent'

const wrap = 'mx-auto max-w-6xl px-5 sm:px-8'
const heading = 'font-display text-3xl leading-none tracking-[-.035em] sm:text-5xl'
const underlined = 'font-semibold underline decoration-2 underline-offset-4'
const textLink = `${underlined} hover:text-signal`

function Header() {
  return (
    <header className={`${wrap} flex items-center justify-between py-4`}>
      <a href="/" className="font-display text-[1.0625rem] tracking-[-.01em] hover:text-signal">cynolycus.net</a>
      <div className="flex items-center gap-5">
        <a href="#contact" className="font-semibold hover:text-signal">Contact</a>
        <ThemeToggle />
      </div>
    </header>
  )
}

function Intro() {
  return (
    <section id="top" className={`${wrap} grid items-end gap-x-14 gap-y-10 pb-20 pt-8 md:grid-cols-[1fr_minmax(240px,340px)] md:pb-28 md:pt-14`}>
      <div>
        <h1 className="-ml-[.03em] font-display text-[13vw] md:text-[min(8vw,7.5rem)] leading-[.9] tracking-[-.045em] text-signal">{content.name}</h1>
        <p className="mt-8 max-w-[30ch] text-pretty text-2xl font-semibold leading-tight sm:text-3xl">{content.headline}</p>
        <p className="mt-5 max-w-[58ch] text-pretty text-lg text-muted">{content.summary}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={resume} download="LukeThompson_Resume.pdf" className="press bg-cloud px-6 py-3.5 font-bold text-night">Download resume</a>
          <a href={`mailto:${content.email}`} className={textLink}>Email me</a>
          {content.links.map((link) => <a key={link.label} href={link.href} className={textLink}>{link.label}</a>)}
        </div>
      </div>
      <img src={portrait} alt="Luke Thompson" width={800} height={960} fetchPriority="high" className="w-full max-w-64 md:max-w-none" />
    </section>
  )
}

function Offers() {
  return (
    <section id="work" className="bg-panel">
      <div className={`${wrap} grid gap-x-16 gap-y-20 py-20 md:grid-cols-2 md:py-28`}>
        {content.offers.map((offer) => (
          <div key={offer.title}>
            <h2 className={heading}>{offer.title}</h2>
            <p className="mt-5 max-w-[34ch] text-pretty text-xl font-semibold leading-snug text-signal">{offer.promise}</p>
            <ul className="mt-10 space-y-8">
              {offer.proof.map((item) => (
                <li key={item.title}>
                  <h3 className="text-lg font-bold leading-snug">{item.title}</h3>
                  <p className="mt-1.5 max-w-[56ch] text-pretty text-muted">{item.detail}</p>
                  {item.link && <a href={item.link.href} className={`${textLink} mt-2 inline-block`}>{item.link.label}</a>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function Background() {
  return (
    <section id="about" className={`${wrap} grid gap-x-16 gap-y-20 py-20 md:grid-cols-2 md:py-28`}>
      <div>
        <h2 className={heading}>Skills</h2>
        <dl className="mt-10 space-y-6">
          {content.skills.map((skill) => (
            <div key={skill.title}>
              <dt className="text-lg font-bold leading-snug">{skill.title}</dt>
              <dd className="mt-1 max-w-[52ch] text-pretty text-muted">{skill.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h2 className={heading}>Background</h2>
        <ul className="mt-10 space-y-6">
          {content.background.map((item) => (
            <li key={item.title} className="grid gap-x-6 sm:grid-cols-[7.5rem_1fr]">
              <span className="pt-0.5 text-muted">{item.when}</span>
              <div>
                <h3 className="text-lg font-bold leading-snug">{item.title}</h3>
                <p className="mt-1 text-pretty text-muted">{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      location.href = `mailto:${content.email}`
    }
  }

  return (
    <footer id="contact" className="bg-signal text-night">
      <div className={`${wrap} py-16 md:py-24`}>
        <h2 className="max-w-[16ch] text-balance font-display text-[clamp(2.25rem,6vw,4.75rem)] leading-[.95] tracking-[-.04em]">{content.contact}</h2>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={`mailto:${content.email}`} className="press bg-night px-4 sm:px-6 py-3.5 font-bold text-cloud">{content.email}</a>
          <button type="button" onClick={copyEmail} className={`${underlined} cursor-pointer`}><span aria-live="polite">{copied ? 'Copied' : 'Copy address'}</span></button>
          <a href={resume} download="LukeThompson_Resume.pdf" className={underlined}>Download resume</a>
        </div>
      </div>
    </footer>
  )
}

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <main>
        <Intro />
        <Offers />
        <Background />
      </main>
      <Contact />
    </>
  )
}
