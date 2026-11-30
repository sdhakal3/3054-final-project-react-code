import PageLayout from "../components/layout/PageLayout.jsx";
import OverviewCard from "../components/home/OverviewCard.jsx";
import OrchestraCard from "../components/home/OrchestraCard.jsx";
import MusicTheoryCard from "../components/home/MusicTheoryCard.jsx";
import HomeReferencesCard from "../components/home/HomeReferencesCard.jsx";

// the only page (besides login) a user who is not logged in can see
function HomePage(){
    return (
        <PageLayout
            headerProps={{ title: "The Orchestra and Music Theory" }}
            mainProps={{ className: "cards" }}>
            <title>Home Page</title>
            <OverviewCard />
            <OrchestraCard />
            <MusicTheoryCard />
            <HomeReferencesCard />
        </PageLayout>
    );
}

export default HomePage;
