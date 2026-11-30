function RadioChoice({ name, value, label, selectedValue, onChange }){
    return (
        <label className="choice">
            <input type="radio" name={name} value={value} required
                checked={selectedValue === value} onChange={onChange} /> {label}
        </label>
    );
}

export default RadioChoice;
