import { 
    IMAGE_DIR 
} from "../../constants.js";

function Figure({ image, imageClass }){
    return (
        <figure className="img_container">
            <img src={IMAGE_DIR + image.src} alt={image.alt} className={imageClass} />
            <figcaption>{image.caption}</figcaption>
        </figure>
    );
}

export default Figure;
