import ReferenceList from "../common/ReferenceList.jsx";

const REFERENCES = [
    {
        source: "MusicNotes",
        title: "How To Read Sheet Music: A Step-by-Step Guide",
        url: "https://www.musicnotes.com/blog/how-to-read-sheet-music/"
    }
];

function ExtraInfoReferencesCard(){
    return (
        <section className="card">
            <h2>References</h2>
            <ReferenceList references={REFERENCES} />
        </section>
    );
}

export default ExtraInfoReferencesCard;
