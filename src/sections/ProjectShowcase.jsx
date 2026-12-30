import { useEffect, useRef, useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import { pad, projects } from '../data/projects.js'
import ProjectPanel from './ProjectPanel.jsx'
import TvSet from './TvSet.jsx'
import './ProjectShowcase.css'

// Section 02: The work. A vintage television where each project is a channel.
// The list of channels lives in src/data/projects.js. This file only runs the TV.

function ProjectShowcase() {
    const [index, setIndex] = useState(0)
    const [shotIndex, setShotIndex] = useState(0)
    const [tuning, setTuning] = useState(false)
    const timer = useRef(null)

    const project = projects[index]
    const total = projects.length
    const shotCount = project.platform === 'web' ? project.screens.length : 0

    // Change channel: a short burst of static, unless the visitor prefers less motion.
    function tuneTo(next) {
        const target = (next + total) % total
        if (target === index) return

        window.clearTimeout(timer.current)
        setIndex(target)
        setShotIndex(0)

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reduceMotion) {
            setTuning(false)
            return
        }
        setTuning(true)
        timer.current = window.setTimeout(() => setTuning(false), 450)
    }

    function changeShot(step) {
        setShotIndex((current) => (current + step + shotCount) % shotCount)
    }

    // Tidy up the timer if the section ever leaves the page
    useEffect(() => () => window.clearTimeout(timer.current), [])

    return (
        <section className="section section--ink work" id="work" aria-label="Selected work">
            <div className="container stack stack--lg">
                <SectionHeading
                    number="02"
                    marker="THE WORK"
                    title="Now showing."
                    intro="Flip through the channels. Each one is a project I built, alone or with a team."
                />

                <div className="work__stage">
                    <div className="work__tv">
                        <TvSet project={project} shotIndex={shotIndex} tuning={tuning} />

                        <div className="controls">
                            <nav className="channels" aria-label="Channels">
                                <button
                                    className="channels__step"
                                    type="button"
                                    onClick={() => tuneTo(index - 1)}
                                    aria-label="Previous channel"
                                >
                                    &lsaquo;
                                </button>
                                <ol className="channels__list">
                                    {projects.map((item, position) => (
                                        <li key={item.id}>
                                            <button
                                                className="channels__btn"
                                                type="button"
                                                onClick={() => tuneTo(position)}
                                                aria-current={position === index ? 'true' : undefined}
                                                aria-label={`Channel ${pad(item.channel)}: ${item.title}`}
                                            >
                                                {pad(item.channel)}
                                            </button>
                                        </li>
                                    ))}
                                </ol>
                                <button
                                    className="channels__step"
                                    type="button"
                                    onClick={() => tuneTo(index + 1)}
                                    aria-label="Next channel"
                                >
                                    &rsaquo;
                                </button>
                            </nav>

                            {shotCount > 1 && (
                                <div className="shots" role="group" aria-label="Screenshots">
                                    <button
                                        className="channels__step"
                                        type="button"
                                        onClick={() => changeShot(-1)}
                                        aria-label="Previous screenshot"
                                    >
                                        &lsaquo;
                                    </button>
                                    <span className="shots__count">
                                        Screen {shotIndex + 1} / {shotCount}
                                    </span>
                                    <button
                                        className="channels__step"
                                        type="button"
                                        onClick={() => changeShot(1)}
                                        aria-label="Next screenshot"
                                    >
                                        &rsaquo;
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <ProjectPanel project={project} />
                </div>

                {/* Read aloud by screen readers whenever the channel changes */}
                <p className="visually-hidden" aria-live="polite">
                    Channel {pad(project.channel)}: {project.title}
                </p>
            </div>
        </section>
    )
}

export default ProjectShowcase