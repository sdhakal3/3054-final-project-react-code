import { 
    useFootnotes 
} from "../../hooks/useFootnotes.js";

// references is a list of { source, title, url }, item number n gets the id fn n
function ReferenceList({ references }){
    const { registerFootnote } = useFootnotes();
    return (
        <ol>
            {references.map((reference, index) => (
                <li key={reference.url} id={`fn${index + 1}`}
                    ref={node => registerFootnote(index + 1, node)}>
                    {reference.source}, &ldquo;<a href={reference.url}>{reference.title}</a>&rdquo;.
                </li>
            ))}
        </ol>
    );
}

export default ReferenceList;
