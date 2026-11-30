import { 
    useCallback, 
    useState 
} from "react";
import { 
    describeError 
} from "../utils/feedback.js";

// keeps the one status message (working, success or error) a form is showing
export function useFeedback(){
    const [status, setStatus] = useState(null);
    const [isBusy, setIsBusy] = useState(false);

    // Shows only one message in status container
    const showStatus = useCallback((kind, text) => setStatus({ kind, text }), []);
    // empty status container
    const clearStatus = useCallback(() => setStatus(null), []);

    const runWithFeedback = useCallback(async ({workingText, successText, task}) => {
        setIsBusy(true);
        showStatus("working", workingText);
        try {
            const result = await task();
            if (successText === null) {
                clearStatus();
            } else {
                const text = typeof successText === "function" ? successText(result) : successText;
                showStatus("success", text);
            }
            return true;
        } catch (error) {
            showStatus("error", describeError(error));
            return false;
        } finally {
            setIsBusy(false);
        }
    }, [showStatus, clearStatus]);

    return { status, isBusy, showStatus, clearStatus, runWithFeedback };
}
