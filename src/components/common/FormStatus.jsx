const STATUS_KINDS = {
    working: { cssClass: "status_working", role: "status" },
    success: { cssClass: "status_success", role: "status" },
    error: { cssClass: "status_error", role: "alert" }
};

// status is { kind, text } from useFeedback, or null when there is nothing to say
function FormStatus({ status }){
    if (status === null) {
        return <div className="form_status"></div>;
    }
    const { cssClass, role } = STATUS_KINDS[status.kind];
    return (
        <div className="form_status">
            <p className={`status_item ${cssClass}`} role={role}>
                {status.kind === "working" && <span className="spinner" aria-hidden="true"></span>}
                {status.text}
            </p>
        </div>
    );
}

export default FormStatus;
