import { 
    Link 
} from "react-router-dom";
import ActionButton from "../common/ActionButton.jsx";

const MESSAGES = {
    chooseDifferentFamily: "Choose a different family",
    reviewBasics: "Review the music theory basics",
    nextStepsHeading: "What would you like to do next?"
};

function NextStepsCard({ family, onPickInstrument, onPickFamily }){
    return (
        <section className="card">
            <h2>{MESSAGES.nextStepsHeading}</h2>
            <div className="next_steps">
                <ActionButton label={`Explore another ${family.name.toLowerCase()} instrument`} onClick={onPickInstrument} />
                <ActionButton label={MESSAGES.chooseDifferentFamily} onClick={onPickFamily} />
                <Link to="/extra-info" className="action_button">{MESSAGES.reviewBasics}</Link>
            </div>
        </section>
    );
}

export default NextStepsCard;
