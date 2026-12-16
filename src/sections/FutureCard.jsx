import Placeholder from '../components/Placeholder.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

// Section 04: Why work with me. The fortune card beside four short points.

function FutureCard() {
    return (
        <section className="section" id="why" aria-label="Why work with me">
            <div className="container stack stack--lg">
                <SectionHeading number="04" marker="A LITTLE FORESIGHT" title="Why work with me." />
                <Placeholder
                    title="Fortune card and four working-style points"
                    note="Card with a halftone underglow on the left, points on the right."
                />
            </div>
        </section>
    )
}

export default FutureCard