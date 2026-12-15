// A button that can also be a link.
// - Give it an "href" and it renders a real <a> (for going to a page or section).
// - Leave "href" out and it renders a real <button> (for actions like next/previous).
// Using the correct HTML element matters: it is what makes keyboards and
// screen readers understand it.

function Button({ href, onClick, variant = 'solid', arrow = false, children, ...rest }) {
    const className = ['btn', variant === 'outline' && 'btn--outline', variant === 'accent' && 'btn--accent']
        .filter(Boolean)
        .join(' ')

    const content = (
        <>
            {children}
            {arrow && (
                <span className="btn__arrow" aria-hidden="true">
                    ↗
                </span>
            )}
        </>
    )

    if (href) {
        return (
            <a className={className} href={href} {...rest}>
                {content}
            </a>
        )
    }

    return (
        <button className={className} type="button" onClick={onClick} {...rest}>
            {content}
        </button>
    )
}

export default Button