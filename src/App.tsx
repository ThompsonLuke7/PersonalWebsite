import { useEffect, useRef, useState } from 'react'
import PortfolioPage, { featuredToDisplayProject, type Repo } from './components/PortfolioPage'
import { EXCLUDED_REPOS, featuredProjects, GITHUB_USERNAME, sortByProjectOrder } from './content/siteContent'
import useReveal from './hooks/useReveal'

export default function App() {
  const [repos, setRepos] = useState<Repo[]>([])
  const [repoStatus, setRepoStatus] = useState<'idle' | 'loading' | 'loaded' | 'error'>('idle')
  const [copied, setCopied] = useState(false)
  useReveal()

  const mainRef = useRef<HTMLElement>(null)
  const heroContentRef = useRef<HTMLDivElement>(null)
  const focusCardRef = useRef<HTMLDivElement>(null)
  const workRef = useRef<HTMLElement>(null)
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!GITHUB_USERNAME) return
    const controller = new AbortController()
    setRepoStatus('loading')
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((response) => {
        if (!response.ok) throw new Error('Could not load repositories')
        return response.json()
      })
      .then((data: Repo[]) => {
        const visibleRepos = data.filter((repo) => !repo.name.includes('.github') && !EXCLUDED_REPOS.has(repo.name))
        setRepos(sortByProjectOrder(visibleRepos).slice(0, 6))
        setRepoStatus('loaded')
      })
      .catch((error: Error) => {
        if (error.name !== 'AbortError') setRepoStatus('error')
      })
    return () => controller.abort()
  }, [])

  // The browser looks for #work before React has rendered it.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  const projects = repos.length ? repos : featuredProjects.map(featuredToDisplayProject)
  const copyEmail = async () => {
    await navigator.clipboard?.writeText('Lukethompson2203@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return <PortfolioPage mainRef={mainRef} heroContentRef={heroContentRef} focusCardRef={focusCardRef} workRef={workRef} footerRef={footerRef} projects={projects} repoStatus={repoStatus} copied={copied} copyEmail={copyEmail} />
}
