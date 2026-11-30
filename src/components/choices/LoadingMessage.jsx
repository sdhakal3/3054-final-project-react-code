function LoadingMessage({ text }){
    return (
        <p className="status_message" role="status">
            <span className="spinner" aria-hidden="true"></span>{text}
        </p>
    );
}

export default LoadingMessage;
