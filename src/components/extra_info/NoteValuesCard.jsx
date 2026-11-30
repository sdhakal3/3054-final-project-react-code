import { 
    IMAGE_DIR 
} from "../../constants.js";
import FootnoteMarker from "../common/FootnoteMarker.jsx";

function NoteValuesCard(){
    return (
        <section className="card">
            <div className="img_box">
                <figure className="img_container">
                    <img src={`${IMAGE_DIR}notevalues.png`} alt="Different notes and their values" className="range_img" />
                    <figcaption>Note values</figcaption>
                </figure>
            </div>
            <h2>Notes values <FootnoteMarker number={4} target={1} /></h2>
            <p>
                Whether a note head is filled or open shows us the note’s value, or how long that note should be held. Start with a 
                closed note head with a stem. That’s our quarter note, and it gets one beat. An open note head with a stem is a half 
                note, and it gets two beats. An open note that looks like an “o” without a stem is a whole note, and it gets held for 
                four beats. 
            </p>
        </section>
    );
}

export default NoteValuesCard;
