import PageLayout from "../components/layout/PageLayout.jsx";
import NotationIntroCard from "../components/extra_info/NotationIntroCard.jsx";
import StaffCard from "../components/extra_info/StaffCard.jsx";
import ClefsCard from "../components/extra_info/ClefsCard.jsx";
import NotesOnStaffCard from "../components/extra_info/NotesOnStaffCard.jsx";
import NoteValuesCard from "../components/extra_info/NoteValuesCard.jsx";
import ExtraInfoReferencesCard from "../components/extra_info/ExtraInfoReferencesCard.jsx";

function ExtraInfoPage(){
    return (
        <PageLayout
            headerProps={{ title: "Extra Info", prompt: "Continuation on basics of music theory", backLink: "/" }}
            mainProps={{ className: "cards" }}>
            <title>Extra Info</title>
            <NotationIntroCard />
            <StaffCard />
            <ClefsCard />
            <NotesOnStaffCard />
            <NoteValuesCard />
            <ExtraInfoReferencesCard />
        </PageLayout>
    );
}

export default ExtraInfoPage;
