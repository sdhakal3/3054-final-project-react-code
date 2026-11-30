function ChoiceButton({ choice, onChoose }){
    return (
        <button type="button" className={`family ${choice.id}`} onClick={() => onChoose(choice)}>
            <span className="family_name">{choice.name}</span>
        </button>
    );
}

export default ChoiceButton;
