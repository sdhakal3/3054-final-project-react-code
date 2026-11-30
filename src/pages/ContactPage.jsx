import PageLayout from "../components/layout/PageLayout.jsx";
import ContactForm from "../components/contact/ContactForm.jsx";

function ContactPage(){
    return (
        <PageLayout
            headerProps={{ title: "The Orchestra", prompt: "Send us your feedback.", backLink: "/" }}
            mainProps={{ className: "contact" }}>
            <title>Contact Us</title>
            <ContactForm />
        </PageLayout>
    );
}

export default ContactPage;
