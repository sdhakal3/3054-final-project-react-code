import Figure from "../common/Figure.jsx";
import FootnoteMarker from "../common/FootnoteMarker.jsx";

function IntroCard({ instrument }){
    return (
        <section className="card">
            <Figure image={instrument.image} imageClass="instrument_img" />
            <h2>{instrument.whatTitle}</h2>
            <p>{instrument.intro}<FootnoteMarker number={1} /></p>
        </section>
    );
}

export default IntroCard;
