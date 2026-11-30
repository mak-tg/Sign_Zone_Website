export function observeGridReveals(grid: HTMLElement, cardSelector: string) {
  if (!('IntersectionObserver' in window)) return

  const mobile = window.matchMedia('(max-width: 760px)')
  const cards = Array.from(
    grid.querySelectorAll<HTMLElement>(`:scope > ${cardSelector}:not(.grid-card-visible)`)
  )
  const observer = new IntersectionObserver((entries) => {
    const visibleRows = new Set<number>()
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting || !(target instanceof HTMLElement)) continue
      if (mobile.matches) {
        reveal(target)
      } else {
        visibleRows.add(target.offsetTop)
      }
    }

    if (visibleRows.size > 0) {
      for (const card of cards) {
        if (visibleRows.has(card.offsetTop)) reveal(card)
      }
    }
  }, { rootMargin: '0px 0px -24px 0px' })

  function reveal(card: HTMLElement) {
    card.classList.add('grid-card-visible')
    observer.unobserve(card)
  }

  for (const card of cards) {
    card.classList.add('grid-card-reveal')
    observer.observe(card)
  }

  return () => observer.disconnect()
}
