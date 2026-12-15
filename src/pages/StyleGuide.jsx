import Button from '../components/Button.jsx'
import Label from '../components/Label.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

// Temporary page: a "specimen sheet" so we can SEE the design system
// before building real sections. It will be removed later.

const swatches = [
    { name: 'Vintage Ivory', hex: '#F4EFE6', use: 'Page background (60%)' },
    { name: 'Ink Black', hex: '#171717', use: 'Text, outlines (30%)' },
    { name: 'Vintage Crimson', hex: '#A83232', use: 'Accent (10%)' },
    { name: 'Aged Paper', hex: '#E6DDD0', use: 'Panels' },
    { name: 'Dusty Grey', hex: '#858078', use: 'Decorative only' },
    { name: 'Faded Parchment', hex: '#C5B8A5', use: 'Borders' },
]

function StyleGuide() {
    return (
        <main>
            <section className="section">
                <div className="container stack stack--lg">
                    <SectionHeading
                        as="h1"
                        number="00"
                        marker="DESIGN FOUNDATION"
                        title="Style guide."
                        intro="A temporary specimen sheet: colours, type, buttons and labels, before any real section is built."
                    />

                    <div className="cluster">
                        <Label>PORTFOLIO / 2026</Label>
                        <Label variant="stamp">APPROVED</Label>
                        <Label>NO. 0001</Label>
                    </div>
                </div>
            </section>

            <section className="section section--paper">
                <div className="container stack stack--lg">
                    <SectionHeading number="01" marker="COLOUR" title="The palette." as="h2" />
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(10rem, 1fr))',
                            gap: 'var(--space-md)',
                        }}
                    >
                        {swatches.map((s) => (
                            <div key={s.hex}>
                                <div
                                    style={{
                                        background: s.hex,
                                        height: '6rem',
                                        border: 'var(--line-thick) solid var(--ink)',
                                        borderRadius: 'var(--radius-md)',
                                    }}
                                />
                                <p style={{ fontWeight: 800, marginTop: 'var(--space-xs)' }}>{s.name}</p>
                                <p className="label">{s.hex}</p>
                                <p className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                                    {s.use}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container stack stack--lg">
                    <SectionHeading number="02" marker="TYPE" title="The type." as="h2" />
                    <div className="stack">
                        <p className="label">Display / Oi</p>
                        <p className="display-xl">Creative.</p>
                        <p className="display-lg">Logical.</p>
                        <p className="display-md">Intentional.</p>
                    </div>
                    <div className="stack">
                        <p className="label">Heading and body / Manrope</p>
                        <h3>Software Developer with a Designer's Eye</h3>
                        <p className="text-lead">
                            I bring creativity and logic together to design and develop thoughtful digital
                            experiences. This is the lead paragraph size.
                        </p>
                        <p>
                            This is normal body text. It is set in Manrope, kept to a comfortable line length,
                            and sized fluidly so it reads well on a phone and on a wide monitor.
                        </p>
                        <p className="text-muted">
                            This is muted text, used for secondary information. It uses a slightly darker grey
                            than Dusty Grey so it stays readable.
                        </p>
                    </div>
                </div>
            </section>

            <section className="section section--paper">
                <div className="container stack stack--lg">
                    <SectionHeading number="03" marker="CONTROLS" title="Buttons." as="h2" />
                    <div className="cluster">
                        <Button href="#work" arrow>
                            View my work
                        </Button>
                        <Button href="#contact" variant="outline" arrow>
                            Contact me
                        </Button>
                        <Button variant="accent">Next channel</Button>
                    </div>
                    <p className="text-muted">Tab through these with your keyboard to see the focus ring.</p>
                </div>
            </section>

            <section className="section section--ink">
                <div className="container stack stack--lg">
                    <SectionHeading number="04" marker="DARK SURFACE" title="On ink." as="h2" />
                    <p className="text-lead">
                        Dark sections are allowed, but used rarely so the page stays cream-led.
                    </p>
                    <div className="cluster">
                        <Button href="#work" variant="outline" arrow>
                            Outline on dark
                        </Button>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default StyleGuide