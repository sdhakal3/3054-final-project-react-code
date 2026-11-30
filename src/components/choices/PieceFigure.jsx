import { 
    IMAGE_DIR 
} from "../../constants.js";

const OPENS_IN_NEW_TAB = " (opens in a new tab)";

function PieceFigure({ piece }){
    return (
        <figure className="song">
            <a href={piece.url} target="_blank" rel="noopener">
                <img src={IMAGE_DIR + piece.cover} alt={piece.alt} className="song_img" />
                <span className="visually_hidden">{OPENS_IN_NEW_TAB}</span>
            </a>
            <figcaption>
                <strong>{piece.composer}</strong><br />{piece.title}
            </figcaption>
        </figure>
    );
}

export default PieceFigure;
