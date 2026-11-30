import { 
    useContext 
} from "react";
import { 
    FootnoteContext 
} from "../context/footnotecontext.js";

export function useFootnotes(){
    return useContext(FootnoteContext);
}
