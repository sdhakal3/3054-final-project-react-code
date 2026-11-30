function ActionButton({ label, onClick }){
    return (
        <button type="button" className="action_button" onClick={onClick}>{label}</button>
    );
}

export default ActionButton;
