// one label + one single line input, the value is controlled by the form that uses it
function TextField({ id, label, type = "text", placeholder, autoComplete, isRequired = false, value, onChange }){
    return (
        <div className="form_field">
            <label htmlFor={id}>{label}</label>
            <input type={type} id={id} name={id} placeholder={placeholder} autoComplete={autoComplete}
                required={isRequired} value={value} onChange={onChange} />
        </div>
    );
}

export default TextField;
