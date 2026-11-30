import { 
    database, 
    ref, 
    get 
} from "./firebase.js";
import { 
    waitForSignInState 
} from "./authservice.js";
import { 
    withTimeout 
} from "../utils/feedback.js";

const DATABASE_PATH = "families";
const LOAD_TIMEOUT_MS = 10000;

function toList(value){
    if (Array.isArray(value)) {
        return value.filter(item => item !== null && item !== undefined);
    }
    return value ? Object.values(value) : [];
}

function normalizeInstrument(rawInstrument){
    return {
        ...rawInstrument,
        range: { ...rawInstrument.range, image: rawInstrument.range.image ?? null },
        pieces: toList(rawInstrument.pieces),
        references: toList(rawInstrument.references)
    };
}

function normalizeFamilies(rawFamilies){
    return toList(rawFamilies).map(family => ({
        ...family,
        instruments: toList(family.instruments).map(normalizeInstrument)
    }));
}
export async function fetchInstrumentFamilies(){
    const user = await waitForSignInState();
    if (user === null) {
        throw Object.assign(new Error("Login required."), {code: "app/login-required"});
    }
    const snapshot = await withTimeout(get(ref(database, DATABASE_PATH)), LOAD_TIMEOUT_MS);
    if (!snapshot.exists()) {
        throw Object.assign(new Error("No data."), {code: "app/no-data" });
    }
    return normalizeFamilies(snapshot.val());
}
