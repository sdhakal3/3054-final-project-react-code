import IntroCard from "./IntroCard.jsx";
import RangeCard from "./RangeCard.jsx";
import SeatingCard from "./SeatingCard.jsx";
import PiecesCard from "./PiecesCard.jsx";
import ReferencesCard from "./ReferencesCard.jsx";
import NextStepsCard from "./NextStepsCard.jsx";

// the third step, every card about the instrument that was picked
function InstrumentDetail({ family, instrument, onPickInstrument, onPickFamily }){
    return (
        <div className="cards">
            <IntroCard instrument={instrument} />
            <RangeCard instrument={instrument} />
            <SeatingCard instrument={instrument} />
            <PiecesCard instrument={instrument} />
            <ReferencesCard instrument={instrument} />
            <NextStepsCard family={family} onPickInstrument={onPickInstrument} onPickFamily={onPickFamily} />
        </div>
    );
}

export default InstrumentDetail;
