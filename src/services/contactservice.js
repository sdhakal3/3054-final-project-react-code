import { 
    database, 
    ref, 
    push, 
    serverTimestamp 
} from "./firebase.js";
import { 
    withTimeout 
} from "../utils/feedback.js";

const DATABASE_PATH = "contactMessages";
const SAVE_TIMEOUT_MS = 10000;

export async function saveMessage(message){
    const savedReference = await withTimeout(
        push(ref(database, DATABASE_PATH), { ...message, createdAt: serverTimestamp() }),
        SAVE_TIMEOUT_MS);
    return savedReference.key;
}
