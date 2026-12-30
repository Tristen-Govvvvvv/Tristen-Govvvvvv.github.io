import Button from '../components/Button.jsx'
import Label from '../components/Label.jsx'
import { pad } from '../data/projects.js'

// The "now playing" panel beside the TV: title, pitch, role (group projects only),
// highlights, tech tags and links. Everything here is real HTML text.

function ProjectPanel({ project }) {
    const isGroup = project.kind === 'group'
    const platformLabels = { mobile: 'Mobile app', desktop: 'Desktop app', web: 'Web app' }
    const platformLabel = platformLabels[project.platform] ?? 'Web app'
    const { github, live, caseStudy } = project.links
    const hasLinks = Boolean(github || live || caseStudy)

    return (
        <article className="panel" aria-labelledby="panel-title">
            <header className="panel__header">
                <div className="panel__topline">
                    <Label>Now playing / CH {pad(project.channel)}</Label>
                    <span className={isGroup ? 'panel__stamp panel__stamp--group' : 'panel__stamp'}>
                        {isGroup ? 'Group collaboration' : 'Solo production'}
                    </span>
                </div>
                <h3 className="panel__title" id="panel-title">
                    {project.title}
                </h3>
                <p className="panel__pitch">{project.pitch}</p>
                <p className="panel__meta">
                    {[project.year, platformLabel, project.client && `Client: ${project.client}`]
                        .filter(Boolean)
                        .join('  /  ')}
                </p>
            </header>

            <p className="panel__synopsis">{project.synopsis}</p>

            {isGroup && project.role && (
                <section className="panel__role" aria-label="My role">
                    <h4 className="panel__subhead">My role</h4>
                    <p>{project.role}</p>
                </section>
            )}

            <ul className="panel__highlights">
                {project.highlights.map((item) => (
                    <li key={item.title}>
                        <strong>{item.title}</strong> {item.text}
                    </li>
                ))}
            </ul>

            <ul className="panel__tech" aria-label="Technologies used">
                {project.tech.map((tag) => (
                    <li key={tag}>{tag}</li>
                ))}
            </ul>

            {hasLinks && (
                <div className="cluster">
                    {caseStudy && (
                        <Button href={caseStudy} arrow>
                            Case study
                        </Button>
                    )}
                    {live && (
                        <Button href={live} variant="outline" arrow target="_blank" rel="noreferrer">
                            Live site
                        </Button>
                    )}
                    {github && (
                        <Button href={github} variant="outline" arrow target="_blank" rel="noreferrer">
                            GitHub
                        </Button>
                    )}
                </div>
            )}
        </article>
    )
}

export default ProjectPanel