// one label + one multi line box, the value is controlled by the form that uses it
function TextAreaField({ id, label, placeholder, value, onChange }){
    return (
        <div className="form_field">
            <label htmlFor={id}>{label}</label>
            <textarea id={id} name={id} rows={4} placeholder={placeholder}
                value={value} onChange={onChange}></textarea>
        </div>
    );
}

export default TextAreaField;
