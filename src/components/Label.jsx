// A small vintage typewriter-style label.
// variant="stamp" gives the crimson rubber-stamp look.

function Label({ variant = 'plain', children }) {
    const className = variant === 'stamp' ? 'label label--stamp' : 'label'
    return <span className={className}>{children}</span>
}

export default Label