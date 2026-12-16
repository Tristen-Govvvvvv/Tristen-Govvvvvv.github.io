import Button from '../components/Button.jsx'
import Label from '../components/Label.jsx'
import Placeholder from '../components/Placeholder.jsx'
import { siteData } from '../data/site.js'
import './Hero.css'

// Section: Hero. For now this is the typography and layout only.
// The black portal illustration replaces the placeholder in a later phase.

function Hero() {
    return (
        <section className="section hero" id="hero" aria-label="Introduction">
            <div className="container hero__grid">
                <div className="hero__copy stack">
                    <Label>{siteData.heroLabel}</Label>
                    <h1 className="hero__headline">{siteData.heroHeadline}</h1>
                    <div className="stack">
                        <p className="hero__role">{siteData.heroTitle}</p>
                        <p className="text-lead hero__intro">{siteData.heroIntro}</p>
                    </div>
                    <div className="cluster">
                        <Button href={siteData.cvUrl} arrow target="_blank" rel="noreferrer">
                            View my CV
                        </Button>
                    </div>
                </div>

                <div className="hero__portal">
                    <Placeholder title="Portal illustration" note="Black swirl with small cartoon characters." />
                </div>
            </div>

            <div className="container hero__footer">
                <Label>Portfolio / 2026</Label>
                <Label>Scroll to explore &darr;</Label>
            </div>
        </section>
    )
}

export default Hero