import Placeholder from '../components/Placeholder.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

// Section 02: The work. The vintage television and the "now playing" panel.

function ProjectShowcase() {
    return (
        <section className="section" id="work" aria-label="Selected work">
            <div className="container stack stack--lg">
                <SectionHeading number="02" marker="THE WORK" title="Now showing." />
                <Placeholder
                    title="Vintage television and project panel"
                    note="Apollo is Channel 01. Built for 6 to 7 channels, with no fixed cap."
                />
            </div>
        </section>
    )
}

export default ProjectShowcase