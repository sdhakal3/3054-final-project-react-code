import { 
    IMAGE_DIR 
} from "../../constants.js";
import FootnoteMarker from "../common/FootnoteMarker.jsx";

function OrchestraCard(){
    return (
        <section className="card">
            <h2>The Orchestra/Orchestration <FootnoteMarker number={1} /> </h2>
            <div className="img_box">
                <figure className="img_container">
                    <img src={`${IMAGE_DIR}orchestra.jpg`} alt="A picture of an orchestra" className="range_img" />
                    <figcaption>An Orchestra.</figcaption>
                </figure>
            </div>
            <p>
                In general terms, Orchestras are groups of musicians playing instruments together. The first orchestras formed 
                more than 400 years ago. For composers and audiences alike, it was love at first sound.  Orchestras most often 
                play classical, instrumental music and you can quickly identify them by their characteristic mix of instruments 
                from four main instrument families, which we'll build onto later. When orchestras are really large, they are called
                symphony orchestras.   
            </p>
            <p>
                Orchestra musicians practice, listen carefully, and cooperate to make great music. Everyone has an important 
                role to play, but there are a few people with extra responsibilities during a performance. For example, The conductor 
                is the person who stands on the podium and leads the orchestra. Conductors guide the musicians on when and how fast 
                and loud to play. The concertmaster, usually the lead violin player, is kind of like an assistant to the conductor. 
                Concertmasters walk out on stage before the conductor appears and take a bow before sitting down and giving the signal 
                for the orchestra to tune. The lead oboe player plays the “A” note that all the other musicians tune (adjust) their 
                instruments to match. This step, which sounds a little crazy for a minute, ensures that all the instruments sound perfect 
                together when the music starts. The soloist can be an orchestra member or a guest musician who performs music that features 
                one instrument over all the others; soloists play their instruments with extraordinary skill.
            </p>
        </section>
    );
}

export default OrchestraCard;
