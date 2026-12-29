// Links to the old one-page site (cynolycus.net/#work) now live on /about-me.
if (/^#(top|work|about|contact)$/.test(location.hash)) location.replace(`/about-me${location.hash}`)

const deck = document.querySelector<HTMLElement>('.deck')!
const plates = [...deck.querySelectorAll<HTMLElement>('.plate')]
const links = plates.map((plate) => plate.querySelector('a')!)
const strip = deck.querySelector<HTMLElement>('.bot img')
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
let current = 0

function show(index: number, instant: boolean) {
  if (index < 0 || index === current) return
  deck.classList.toggle('is-instant', instant)
  deck.style.setProperty('--face', index > current ? '-1' : '1')
  deck.style.setProperty('--o', String(index))
  plates[current].classList.remove('is-open')
  plates[index].classList.add('is-open')
  current = index
  if (!instant && !reduceMotion.matches) {
    strip?.getAnimations().forEach((animation) => animation.cancel())
    strip?.animate({ transform: ['translateX(0)', 'translateX(-100%)'] }, { duration: 420, easing: 'steps(8)' })
  }
}

const plateOf = (event: Event) => plates.indexOf((event.target as Element).closest<HTMLElement>('.plate')!)

// Only a real pointer move counts. Browsers also report a hover when a plate
// slides under a still cursor, which would fight the arrow keys.
let x = NaN
let y = NaN
deck.addEventListener('pointermove', (event) => {
  if (event.clientX === x && event.clientY === y) return
  x = event.clientX
  y = event.clientY
  show(plateOf(event), false)
})

deck.addEventListener('focusin', (event) => {
  if ((event.target as Element).matches(':focus-visible')) show(plateOf(event), true)
})

addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
  if (!step) return
  event.preventDefault()
  const focused = links.indexOf(document.activeElement as HTMLAnchorElement)
  const next = focused < 0 && step < 0 ? current : Math.min(Math.max(current + step, 0), links.length - 1)
  links[next].focus()
  show(next, true)
})
