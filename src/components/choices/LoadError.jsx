import ActionButton from "../common/ActionButton.jsx";

const MESSAGES = {
    loadFailed: "Sorry, the instrument data could not be loaded.",
    retry: "Try again"
};

function LoadError({ errorText, onRetry }){
    return (
        <div className="status_message" role="alert">
            <p>{MESSAGES.loadFailed}</p>
            <p>{errorText}</p>
            <ActionButton label={MESSAGES.retry} onClick={onRetry} />
        </div>
    );
}

export default LoadError;
