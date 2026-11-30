import { 
    useFootnotes 
} from "../../hooks/useFootnotes.js";

// number is what is shown, target is the footnote it jumps to (the same unless a footnote is reused)
function FootnoteMarker({ number, target = number }){
    const { jumpToFootnote } = useFootnotes();
    return (
        <sup>
            <button type="button" id={`ref${number}`} className="footnote_button"
                title="Jump to footnote" aria-label={`Jump to footnote ${target}`}
                onClick={() => jumpToFootnote(target)}>
                [{number}]
            </button>
        </sup>
    );
}

export default FootnoteMarker;
