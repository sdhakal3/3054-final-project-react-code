import Figure from "../common/Figure.jsx";
import FootnoteMarker from "../common/FootnoteMarker.jsx";

const TREBLE_CLEF_IMAGE = { src: "treble_clef.webp", alt: "The treble clef", caption: "Treble Clef" };
const BASS_CLEF_IMAGE = { src: "bass_clef.png", alt: "The bass clef", caption: "Bass Clef" };

// the two clef pictures sit side by side in one box
function ClefsCard(){
    return (
        <section className="card">
            <div className="img_box clef_box">
                <Figure image={TREBLE_CLEF_IMAGE} imageClass="clef_pair_img" />
                <Figure image={BASS_CLEF_IMAGE} imageClass="clef_pair_img" />
            </div>
            <h2>Clefs <FootnoteMarker number={2} target={1} /></h2>
            <p>
                There are two main clefs with which to familiarize yourself:
            </p>
            <ul>
                <li>Treble Clef: The treble clef has the ornamental letter G on the far left side. The G’s inner swoop 
                        encircles the “G” line on the staff. The treble clef notates the higher registers of music, so if your 
                        instrument has a higher pitch, such as a flute, violin, or saxophone, your sheet music is written in the 
                        treble clef.</li>
                <li>Bass Clef: The line between the two bass clef dots is the “F” line on the bass clef staff, and it’s also 
                        referred to as the F clef. The bass clef notates the lower registers of music, so if your instrument has 
                        a lower pitch, such as a bassoon, tuba, or cello, your sheet music is written in the bass clef.</li>
            </ul>
        </section>
    );
}

export default ClefsCard;
