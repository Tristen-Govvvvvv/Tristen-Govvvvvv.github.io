import portalUrl from '../assets/hero/portal.svg'
import { siteData } from '../data/site.js'
import './HeroPortal.css'

// The black spiral portal plus the small characters that float out of it.
// Everything in here is decoration, so the whole thing is hidden from screen readers.
//
// Each character comes from siteData.heroCharacters. While a character has no
// image yet (src is null) a dashed placeholder box shows where it will go.

function HeroPortal() {
    return (
        <div className="portal" aria-hidden="true">
            <img className="portal__swirl" src={portalUrl} alt="" width="1000" height="1000" />

            {siteData.heroCharacters.map((item) => (
                <div
                    key={item.id}
                    className="portal__item"
                    style={{
                        '--x': `${item.x}%`,
                        '--y': `${item.y}%`,
                        '--w': `${item.size}%`,
                        '--rot': `${item.rotate}deg`,
                        '--delay': `${item.delay}s`,
                    }}
                >
                    <div className="portal__float">
                        {item.src ? (
                            <img src={item.src} alt="" />
                        ) : (
                            <div className="portal__slot">{item.label}</div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default HeroPortal