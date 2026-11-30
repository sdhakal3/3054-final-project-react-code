import { 
    IMAGE_DIR 
} from "../../constants.js";
import FootnoteMarker from "../common/FootnoteMarker.jsx";

function NotesOnStaffCard(){
    return (
        <section className="card">
            <div className="img_box">
                <figure className="img_container">
                    <img src={`${IMAGE_DIR}notesonstaff.png`} alt="Notes on a musical staff" className="range_img" />
                    <figcaption>Notes on staff</figcaption>
                </figure>
            </div>
            <h2>Notes on a staff <FootnoteMarker number={3} target={1} /></h2>
            <p>
                Notes placed on the staff tell us which note letter to play on our instrument and how long to play it. There are three 
                parts of each note, the note head, the stem, and the flag. All music notes have a note head, either filled (black) or 
                open (white). Where the note head sits on the staff (either on a line or space) determines which note you will play.
                The note stem is a thin line that extends either up or down from the note head. The line extends from the right if pointing 
                upward or from the left if pointing downward. The direction of the line doesn’t affect how you play the note but serves 
                to make the notes easier to read while allowing them to fit neatly on the staff. 
            </p>
        </section>
    );
}

export default NotesOnStaffCard;
