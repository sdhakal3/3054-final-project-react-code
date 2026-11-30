import ReferenceList from "../common/ReferenceList.jsx";

const REFERENCES_HEADING = "References";

function ReferencesCard({ instrument }){
    return (
        <section className="card">
            <h2>{REFERENCES_HEADING}</h2>
            <ReferenceList references={instrument.references} />
        </section>
    );
}

export default ReferencesCard;
