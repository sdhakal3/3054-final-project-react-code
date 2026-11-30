import { 
    useEffect, 
    useRef, 
    useState 
} from "react";
import { 
    fetchInstrumentFamilies 
} from "../services/instrumentservice.js";
import { 
    describeError 
} from "../utils/feedback.js";
import PageLayout from "../components/layout/PageLayout.jsx";
import ChoiceRow from "../components/choices/ChoiceRow.jsx";
import InstrumentDetail from "../components/choices/InstrumentDetail.jsx";
import LoadingMessage from "../components/choices/LoadingMessage.jsx";
import LoadError from "../components/choices/LoadError.jsx";

/* ---------- Constants ---------- */

const MESSAGES = {
    loading: "Loading instruments...",
    chooseFamily: "Choose an instrument family to start.",
    backToFamilies: "\u2190 Back to families",
    loadFailed: "Sorry, the instrument data could not be loaded."
};
const NO_SELECTION = { family: null, instrument: null };

function getPromptText(loadState, selection){
    if (loadState.phase === "loading") {
        return MESSAGES.loading;
    }
    if (loadState.phase === "error") {
        return MESSAGES.loadFailed;
    }
    if (selection.family === null) {
        return MESSAGES.chooseFamily;
    }
    if (selection.instrument === null) {
        return `Now pick a ${selection.family.name.toLowerCase()} instrument.`;
    }
    return `You picked ${selection.instrument.name.toLowerCase()}!`;
}

function ChoicesPage(){
    const [loadState, setLoadState] = useState({ phase: "loading", families: [], errorText: "" });
    const [attempt, setAttempt] = useState(0);
    const [selection, setSelection] = useState(NO_SELECTION);
    const promptRef = useRef(null);
    const shouldMoveFocus = useRef(false);

    // loads and starts the two step process
    useEffect(() => {
        let isCancelled = false;
        async function loadAndStart(){
            try {
                const families = await fetchInstrumentFamilies();
                if (!isCancelled) {
                    setLoadState({ phase: "ready", families, errorText: "" });
                }
            } catch (error) {
                if (!isCancelled) {
                    setLoadState({ phase: "error", families: [], errorText: describeError(error) });
                }
            }
        }
        loadAndStart();
        return () => { isCancelled = true; };
    }, [attempt]);

    // after a step changes (but not the very first one) focus goes to the prompt and the page goes back up
    useEffect(() => {
        if (shouldMoveFocus.current) {
            shouldMoveFocus.current = false;
            promptRef.current.focus();
            window.scrollTo(0, 0);
        }
    }, [selection]);

    function showStep(nextSelection){
        shouldMoveFocus.current = true;
        setSelection(nextSelection);
    }
    function retryLoad(){
        setLoadState({ phase: "loading", families: [], errorText: "" });
        setAttempt(previous => previous + 1);
    }

    const { family, instrument } = selection;
    const showFamilyInstruments = () => showStep({ family, instrument: null });
    const showFamilies = () => showStep(NO_SELECTION);

    let backSettings = null;
    if (loadState.phase === "ready" && instrument !== null) {
        backSettings = { label: `\u2190 Back to ${family.name.toLowerCase()}`, onBack: showFamilyInstruments };
    } else if (loadState.phase === "ready" && family !== null) {
        backSettings = { label: MESSAGES.backToFamilies, onBack: showFamilies };
    }

    let content = null;
    if (loadState.phase === "loading") {
        content = <LoadingMessage text={MESSAGES.loading} />;
    } else if (loadState.phase === "error") {
        content = <LoadError errorText={loadState.errorText} onRetry={retryLoad} />;
    } else if (family === null) {
        content = <ChoiceRow choices={loadState.families}
            onChoose={chosenFamily => showStep({ family: chosenFamily, instrument: null })} />;
    } else if (instrument === null) {
        content = <ChoiceRow choices={family.instruments}
            onChoose={chosenInstrument => showStep({ family, instrument: chosenInstrument })} />;
    } else {
        content = <InstrumentDetail family={family} instrument={instrument}
            onPickInstrument={showFamilyInstruments} onPickFamily={showFamilies} />;
    }

    return (
        <PageLayout
            headerProps={{
                title: "The Orchestra",
                prompt: getPromptText(loadState, selection),
                promptRef,
                backSettings
            }}
            mainProps={{ id: "app", "aria-busy": loadState.phase === "loading" }}>
            <title>Choices</title>
            {content}
        </PageLayout>
    );
}

export default ChoicesPage;
