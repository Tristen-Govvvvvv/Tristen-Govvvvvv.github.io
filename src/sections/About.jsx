import Placeholder from '../components/Placeholder.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

// Section 01: About me. Name, headshot, background, a short "design mind" statement,
// and a small toolbox strip that points down to the dollhouse for the full skills.

function About() {
    return (
        <section className="section section--paper" id="about" aria-label="About me">
            <div className="container stack stack--lg">
                <SectionHeading number="01" marker="ABOUT ME" title="Meet the maker." />
                <Placeholder
                    title="Name, headshot, background and experience"
                    note="Content comes from you. Nothing is invented."
                />
            </div>
        </section>
    )
}

export default About