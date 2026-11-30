import { 
    useState 
} from "react";
import { 
    saveMessage 
} from "../../services/contactservice.js";
import { 
    useAuth 
} from "../../hooks/useAuth.js";
import { 
    useFeedback 
} from "../../hooks/useFeedback.js";
import FormStatus from "../common/FormStatus.jsx";
import TextField from "./TextField.jsx";
import TextAreaField from "./TextAreaField.jsx";
import HelpedQuestion from "./HelpedQuestion.jsx";

const MESSAGES = {
    saving: "Sending your feedback...",
    needHelpedAnswer: "Please tell us whether the site helped you.",
    needSomeText: "Please write something in at least one of the two boxes.",
    needLogin: "Please log in before sending feedback."
};

function findMessageProblem(message){
    if (message.helped === "") {
        return MESSAGES.needHelpedAnswer;
    }
    if (message.experience === "" && message.improve === "") {
        return MESSAGES.needSomeText;
    }
    return null;
}

function ContactForm(){
    const { user } = useAuth();
    // the email starts out as the email of whoever is logged in
    const [fields, setFields] = useState({
        name: "",
        email: user !== null && user.email ? user.email : "",
        helped: "",
        experience: "",
        improve: ""
    });
    const { status, isBusy, showStatus, runWithFeedback } = useFeedback();

    function handleFieldChange(event){
        const { name, value } = event.target;
        setFields(previous => ({ ...previous, [name]: value }));
    }

    async function handleSubmit(event){
        event.preventDefault();
        if (user === null) {
            showStatus("error", MESSAGES.needLogin);
            return;
        }
        const message = {
            uid: user.uid,
            name: fields.name.trim(),
            email: fields.email.trim(),
            helped: fields.helped,
            experience: fields.experience.trim(),
            improve: fields.improve.trim()
        };
        const problem = findMessageProblem(message);
        if (problem !== null) {
            showStatus("error", problem);
            return;
        }
        const succeeded = await runWithFeedback({
            workingText: MESSAGES.saving,
            successText: key => `Thank you! Your feedback was received and saved. Reference number: ${key}`,
            task: () => saveMessage(message)
        });
        if (succeeded) {
            setFields({ name: "", email: user.email || "", helped: "", experience: "", improve: "" });
        }
    }

    return (
        <form className="contact_form" id="contactForm" onSubmit={handleSubmit}>
            <h2>Contact Us</h2>
            <p className="form_intro">Please tell us how the site helped you and how I can make it better!</p>
            <TextField id="name" label="Name (optional)" placeholder="Your name" autoComplete="name"
                value={fields.name} onChange={handleFieldChange} />
            <TextField id="email" label="Email" type="email" placeholder="you@example.com" autoComplete="email"
                isRequired={true} value={fields.email} onChange={handleFieldChange} />
            <HelpedQuestion selectedValue={fields.helped} onChange={handleFieldChange} />
            <TextAreaField id="experience" label="Describe your experience!"
                placeholder="What did you learn? What did you enjoy?"
                value={fields.experience} onChange={handleFieldChange} />
            <TextAreaField id="improve" label="How could we improve the site?"
                placeholder="Suggestions, missing instruments, confusing parts..."
                value={fields.improve} onChange={handleFieldChange} />
            <p className="form_hint">Fill in at least one of the two boxes above. Please remember, your message is saved to our database after you press send!</p>
            <div className="form_button">
                <button type="submit" id="contactSubmit" className="action_button" disabled={isBusy} aria-busy={isBusy}>Send Feedback!</button>
            </div>
            <FormStatus status={status} />
        </form>
    );
}

export default ContactForm;
