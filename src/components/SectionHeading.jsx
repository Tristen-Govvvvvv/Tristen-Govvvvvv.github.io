// The standard opening for every homepage section:
//   01 / THE WORK ———————————
//   NOW SHOWING.
//   (optional short intro)
// "as" lets us choose the heading level (h1, h2...) so the page outline stays logical.

function SectionHeading({ number, marker, title, intro, as: Tag = 'h2' }) {
    return (
        <header className="section-heading">
            <p className="section-heading__marker">
                <span className="section-heading__number">{number}</span>
                <span>/ {marker}</span>
                <span className="section-heading__rule" aria-hidden="true" />
            </p>
            <Tag>{title}</Tag>
            {intro && <p className="section-heading__intro">{intro}</p>}
        </header>
    )
}

export default SectionHeading