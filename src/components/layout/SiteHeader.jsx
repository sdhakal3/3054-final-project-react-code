import { 
    Link 
} from "react-router-dom";
import SiteNav from "./SiteNav.jsx";

// backSettings is { label, onBack } for a button, backLink is the path for a plain back link
// promptRef is only given by pages that move focus to their prompt
function SiteHeader({ title, prompt, promptRef, backSettings, backLink }){
    return (
        <header className="site_header">
            {backSettings && (
                <button type="button" className="back_button" onClick={backSettings.onBack}>
                    {backSettings.label}
                </button>
            )}
            {backLink && <Link className="back_button" to={backLink}>&larr; Back</Link>}
            <h1>{title}</h1>
            {promptRef ? (
                <p id="prompt" ref={promptRef} tabIndex={-1} aria-live="polite">{prompt}</p>
            ) : (
                prompt && <p>{prompt}</p>
            )}
            <SiteNav />
        </header>
    );
}

export default SiteHeader;
