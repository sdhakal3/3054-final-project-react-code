import Figure from "../common/Figure.jsx";
import FootnoteMarker from "../common/FootnoteMarker.jsx";

const RANGE_AND_CLEF_HEADING = "Musical range and clef";

function RangeCard({ instrument }){
    const hasRangeImage = instrument.range.image !== null;
    const boxClasses = hasRangeImage ? "img_box" : "img_box clef_box";
    return (
        <section className="card">
            <div className={boxClasses}>
                {hasRangeImage && <Figure image={instrument.range.image} imageClass="range_img" />}
                <Figure image={instrument.clef.image} imageClass="clef_img" />
            </div>
            <h2>{RANGE_AND_CLEF_HEADING}</h2>
            <p>{instrument.range.text}<FootnoteMarker number={2} /></p>
            <p>{instrument.clef.text}<FootnoteMarker number={3} /></p>
        </section>
    );
}

export default RangeCard;
