import { 
    createContext 
} from "react";

// lets a footnote marker scroll to its footnote without touching the DOM directly
export const FootnoteContext = createContext({
    registerFootnote: () => {},
    jumpToFootnote: () => {}
});
