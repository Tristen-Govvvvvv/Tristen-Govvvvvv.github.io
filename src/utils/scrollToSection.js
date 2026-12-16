// Smoothly scrolls to a section of the homepage, then moves keyboard focus to it
// so keyboard and screen-reader users land in the right place too.

export function scrollToSection(id) {
    const section = document.getElementById(id)
    if (!section) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    section.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })

    // tabindex="-1" lets a non-interactive section receive focus from code
    section.setAttribute('tabindex', '-1')
    section.focus({ preventScroll: true })
}