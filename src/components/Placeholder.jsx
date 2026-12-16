import Label from './Label.jsx'

// A clearly-marked empty box that stands in for something we have not built yet.
// Every placeholder says what will go there, so the page works as a map.

function Placeholder({ title, note }) {
    return (
        <div className="placeholder">
            <Label>Placeholder</Label>
            <p className="placeholder__title">{title}</p>
            {note && <p className="placeholder__note">{note}</p>}
        </div>
    )
}

export default Placeholder