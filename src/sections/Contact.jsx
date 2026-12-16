import Placeholder from '../components/Placeholder.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

// Section 05: Contact. The "final transmission": cell tower, email and links.

function Contact() {
    return (
        <section className="section section--ink" id="contact" aria-label="Contact">
            <div className="container stack stack--lg">
                <SectionHeading number="05" marker="FINAL TRANSMISSION" title="Got a project in mind?" />
                <Placeholder
                    title="Cell tower illustration, email, LinkedIn, GitHub and CV"
                    note="The one dark section, with a torn-paper edge above it."
                />
            </div>
        </section>
    )
}

export default Contact