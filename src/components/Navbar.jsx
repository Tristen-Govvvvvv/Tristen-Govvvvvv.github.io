import { useEffect, useState } from 'react'
import { siteData } from '../data/site.js'
import { scrollToSection } from '../utils/scrollToSection.js'
import './Navbar.css'

// The top bar: name on the left, links on the right.
// Two pieces of "state" (information React remembers and re-draws the page for):
//   scrolled  - has the visitor scrolled down? (adds the cream background and thin line)
//   menuOpen  - is the mobile menu open?

function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    // Watch the scroll position. The cleanup function removes the listener when
    // the component disappears, so we never leave stray listeners behind.
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    // While the mobile menu is open, the Escape key closes it.
    useEffect(() => {
        if (!menuOpen) return
        const onKeyDown = (event) => {
            if (event.key === 'Escape') setMenuOpen(false)
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [menuOpen])

    function handleLinkClick(event, id) {
        event.preventDefault()
        setMenuOpen(false)
        scrollToSection(id)
    }

    const headerClass = scrolled || menuOpen ? 'navbar navbar--solid' : 'navbar'
    const linksClass = menuOpen ? 'navbar__links navbar__links--open' : 'navbar__links'

    return (
        <header className={headerClass}>
            <a className="skip-link" href="#main">
                Skip to content
            </a>

            <div className="container navbar__inner">
                <a className="navbar__logo" href="#hero" onClick={(event) => handleLinkClick(event, 'hero')}>
                    {siteData.name.toUpperCase()}
                    <span className="navbar__dot">.</span>
                </a>

                <button
                    type="button"
                    className="navbar__toggle"
                    aria-expanded={menuOpen}
                    aria-controls="primary-nav"
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span className="navbar__bars" aria-hidden="true" />
                </button>

                <nav id="primary-nav" className={linksClass} aria-label="Main">
                    <ul>
                        {siteData.navLinks.map((link) => (
                            <li key={link.id}>
                                <a href={`#${link.id}`} onClick={(event) => handleLinkClick(event, link.id)}>
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Navbar