import { useEffect } from 'react'
import PortfolioPage from './components/PortfolioPage'

export default function App() {
  // The browser looks for #work before React has rendered it.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return <PortfolioPage />
}
