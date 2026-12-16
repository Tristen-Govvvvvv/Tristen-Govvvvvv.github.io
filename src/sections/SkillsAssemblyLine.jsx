import Placeholder from '../components/Placeholder.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

// Section 03: Skills. The dollhouse factory with the doll and the four departments.

function SkillsAssemblyLine() {
    return (
        <section className="section section--paper" id="skills" aria-label="Skills">
            <div className="container stack stack--lg">
                <SectionHeading number="03" marker="THE ASSEMBLY LINE" title="Built in four rooms." />
                <Placeholder
                    title="Dollhouse factory, conveyor and doll"
                    note="Four doll stages, smoke transitions and a work-order panel."
                />
            </div>
        </section>
    )
}

export default SkillsAssemblyLine