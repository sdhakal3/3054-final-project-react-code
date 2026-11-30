import Figure from "../common/Figure.jsx";
import FootnoteMarker from "../common/FootnoteMarker.jsx";

function SeatingCard({ instrument }){
    return (
        <section className="card">
            <Figure image={instrument.seating.image} imageClass="seating_img" />
            <h2>{instrument.seatTitle}</h2>
            <p>{instrument.seating.text}<FootnoteMarker number={4} /></p>
        </section>
    );
}

export default SeatingCard;
