import { 
    Link 
} from "react-router-dom";
import PageLayout from "../components/layout/PageLayout.jsx";

function NotFoundPage(){
    return (
        <PageLayout
            headerProps={{ title: "The Orchestra", prompt: "That page could not be found." }}
            mainProps={{ className: "cards" }}>
            <title>Page Not Found</title>
            <section className="card">
                <h2>Page not found</h2>
                <p>Sorry, nothing lives at this address. <Link to="/">Go back to the home page.</Link></p>
            </section>
        </PageLayout>
    );
}

export default NotFoundPage;
