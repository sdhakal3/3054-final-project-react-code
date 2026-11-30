import { 
    useMemo, 
    useRef 
} from "react";
import { 
    FootnoteContext 
} from "./footnotecontext.js";

function FootnoteProvider({ children }){
    const footnoteNodes = useRef({});

    const value = useMemo(() => ({
        registerFootnote: (number, node) => {
            footnoteNodes.current[number] = node;
        },
        jumpToFootnote: number => {
            const node = footnoteNodes.current[number];
            if (node) {
                node.scrollIntoView({ block: "center" });
            }
        }
    }), []);

    return <FootnoteContext.Provider value={value}>{children}</FootnoteContext.Provider>;
}

export default FootnoteProvider;
