import { 
    Link 
} from "react-router-dom";
import { 
    IMAGE_DIR 
} from "../../constants.js";
import FootnoteMarker from "../common/FootnoteMarker.jsx";

function MusicTheoryCard(){
    return (
        <section className="card">
            <h2>Music Theory <FootnoteMarker number={2} /> </h2>
            <figure className="img_container">
                <img src={`${IMAGE_DIR}sheetmusic.png`} alt="An example of sheet music." className="seating_img" />
                <figcaption>Example of sheet music (Joanna Newsom - Soft As Chalk)</figcaption>
            </figure>
            <p>
                Music theory is the foundation on which all music is built. It's the systematic study of the elements and structures that 
                make up music. Just as a writer must understand grammar and syntax to convey ideas effectively, musicians need a grasp of 
                music theory to communicate through music. Throughout history, prominent musicians and theorists like Pythagoras have 
                contributed to the evolution of music theory. Some essential components of music theory are:
            </p>
            <ul>
                <li>Notes and Scales: Music begins with the organization of sounds into notes. These notes follow specific patterns known as scales.</li>
                <li>Chords: Chords are a group of notes played simultaneously. </li>
                <li>Notation: Musicians use a system of notation, such as sheet music or tablature, to communicate their music visually.</li>
            </ul>
            <p>
                Musicians who can read sheet music fluently have a distinct advantage in rehearsals and live performances. Sight-reading is 
                a skill honed through the study of music theory. For example, a musician with enough practice could read the musical sheet on the
                right in a matter of minutes if not seconds.
            </p>
            <p>
                Ready to start learning more about speific instruments and what part they play in the orchestra? Click <Link to="/choices">here!</Link>
            </p>
        </section>
    );
}

export default MusicTheoryCard;
