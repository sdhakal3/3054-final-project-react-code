import ReferenceList from "../common/ReferenceList.jsx";

const REFERENCES = [
    {
        source: "The Kennedy Center",
        title: "Guide to the Orchestra",
        url: "https://www.kennedy-center.org/education/resources-for-educators/classroom-resources/media-and-interactives/media/music/guide-to-the-orchestra/"
    },
    {
        source: "University of Miami News",
        title: "What is Music Theory and How Can It Enhance Your Career Prospects in the Industry?",
        url: "https://news.miami.edu/uonline/stories/2023/10/what-is-music-theory.html"
    }
];

function HomeReferencesCard(){
    return (
        <section className="card">
            <h2>References</h2>
            <ReferenceList references={REFERENCES} />
        </section>
    );
}

export default HomeReferencesCard;
