import RadioChoice from "./RadioChoice.jsx";

const HELPED_CHOICES = [
    { value: "yes", label: "Yes!" },
    { value: "some", label: "Somewhat" },
    { value: "no", label: "No..." }
];

function HelpedQuestion({ selectedValue, onChange }){
    return (
        <fieldset className="form_field">
            <legend>Did the site help you learn about music theory?</legend>
            {HELPED_CHOICES.map(choice => (
                <RadioChoice key={choice.value} name="helped" value={choice.value} label={choice.label}
                    selectedValue={selectedValue} onChange={onChange} />
            ))}
        </fieldset>
    );
}

export default HelpedQuestion;
