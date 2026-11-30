import { 
    IMAGE_DIR 
} from "../../constants.js";
import FootnoteMarker from "../common/FootnoteMarker.jsx";

function StaffCard(){
    return (
        <section className="card">
            <div className="img_box">
                <figure className="img_container">
                    <img src={`${IMAGE_DIR}staff.png`} alt="An image of the musical staff" className="range_img" />
                    <figcaption>The staff.</figcaption>
                </figure>
            </div>
            <h2>The Staff <FootnoteMarker number={1} /></h2>
            <p>
                The staff consists of five lines and four spaces. Each of those lines and each of those spaces represents a 
                different letter, which in turn represents a note. Sheet music notes, represented by lines and spaces, are 
                named A-G, and the note sequence moves alphabetically up the staff.
            </p>
        </section>
    );
}

export default StaffCard;
