import Button from '../components/Button.jsx'
import Label from '../components/Label.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { siteData } from '../data/site.js'
import { scrollToSection } from '../utils/scrollToSection.js'
import './About.css'

// Section 01: About me.
// Left: a "staff file" card with the portrait. Right: the story in Tristen's words,
// then the quick facts.
// Bottom: a toolbox strip that points down to the dollhouse for the full skills.
// All the words live in src/data/site.js, so editing copy never means editing this file.

function About() {
    const { name, heroTitle, aboutLead, aboutBody, aboutPortrait, aboutFacts, aboutTools } = siteData

    return (
        <section className="section section--paper about" id="about" aria-label="About me">
            <div className="container stack stack--lg">
                <SectionHeading number="01" marker="ABOUT ME" title="Meet the maker." />

                <div className="about__grid">
                    <aside className="about__card" aria-label="Portrait">
                        <span className="about__stamp" aria-hidden="true">
                            <Label variant="stamp">Subject #67</Label>
                        </span>

                        <figure className="about__portrait">
                            {aboutPortrait ? (
                                <img src={aboutPortrait} alt={`Cartoon portrait of ${name}`} width="800" height="1000" />
                            ) : (
                                <div className="about__portrait-slot">
                                    <Label>Portrait to come</Label>
                                </div>
                            )}
                        </figure>

                        <div className="about__id">
                            <p className="about__name">{name}</p>
                            <p className="about__role">{heroTitle}</p>
                        </div>

                    </aside>

                    <div className="about__copy stack">
                        <p className="about__lead">{aboutLead}</p>
                        {aboutBody.map((paragraph) => (
                            <p className="about__body" key={paragraph.slice(0, 24)}>
                                {paragraph}
                            </p>
                        ))}
                        <dl className="about__facts">
                            {aboutFacts.map((fact) => (
                                <div className="about__fact" key={fact.label}>
                                    <dt>{fact.label}</dt>
                                    <dd>{fact.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>

                <div className="about__toolbox">
                    <Label>Toolbox</Label>
                    <ul className="about__tools" aria-label="Tools and technologies">
                        {aboutTools.map((tool) => (
                            <li key={tool}>{tool}</li>
                        ))}
                    </ul>
                    <Button variant="outline" onClick={() => scrollToSection('skills')}>
                        See the full workshop &darr;
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default About