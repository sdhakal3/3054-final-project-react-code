import ChoiceButton from "./ChoiceButton.jsx";

function ChoiceRow({ choices, onChoose }){
    return (
        <div className="families">
            {choices.map(choice => (
                <ChoiceButton key={choice.id} choice={choice} onChoose={onChoose} />
            ))}
        </div>
    );
}

export default ChoiceRow;
