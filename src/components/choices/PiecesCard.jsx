import PieceFigure from "./PieceFigure.jsx";

const PIECES_HEADING = "Popular songs/pieces that feature the instrument:";

function PiecesCard({ instrument }){
    return (
        <section className="card">
            <h2>{PIECES_HEADING}</h2>
            <div className="songs">
                {instrument.pieces.map(piece => (
                    <PieceFigure key={piece.url} piece={piece} />
                ))}
            </div>
        </section>
    );
}

export default PiecesCard;
