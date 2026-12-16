import About from '../sections/About.jsx'
import Contact from '../sections/Contact.jsx'
import FutureCard from '../sections/FutureCard.jsx'
import Hero from '../sections/Hero.jsx'
import ProjectShowcase from '../sections/ProjectShowcase.jsx'
import SkillsAssemblyLine from '../sections/SkillsAssemblyLine.jsx'

// The homepage: all five sections stacked in order, plus the hero at the top.
// This file only decides the ORDER. Each section looks after itself.

function Home() {
    return (
        <main id="main" tabIndex={-1}>
            <Hero />
            <About />
            <ProjectShowcase />
            <SkillsAssemblyLine />
            <FutureCard />
            <Contact />
        </main>
    )
}

export default Home