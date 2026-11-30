import { 
    useState 
} from "react";
import { 
    signUp 
} from "../../services/authservice.js";
import { 
    useFeedback 
} from "../../hooks/useFeedback.js";
import { 
    findPasswordProblem, 
    MIN_PASSWORD_LENGTH 
} from "./passwordrules.js";
import FormStatus from "../common/FormStatus.jsx";

const SIGNING_UP = "Creating your account...";

function SignupForm(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmation, setConfirmation] = useState("");
    const { status, isBusy, showStatus, runWithFeedback } = useFeedback();

    async function handleSignupSubmit(event){
        event.preventDefault();
        const problem = findPasswordProblem(password, confirmation);
        if (problem !== null) {
            showStatus("error", problem);
            return;
        }
        const succeeded = await runWithFeedback({
            workingText: SIGNING_UP,
            successText: null,
            task: () => signUp(email.trim(), password)
        });
        if (succeeded) {
            setEmail("");
            setPassword("");
            setConfirmation("");
        }
    }

    return (
        <form onSubmit={handleSignupSubmit}>
            <div className="login_box">
                <label htmlFor="signupEmail">Email</label>
                <input type="email" id="signupEmail" name="email" placeholder="you@example.com"
                    autoComplete="email" required value={email} onChange={event => setEmail(event.target.value)} />
            </div>
            <div className="login_box">
                <label htmlFor="signupPassword">Password (at least {MIN_PASSWORD_LENGTH} characters)</label>
                <input type="password" id="signupPassword" name="password" autoComplete="new-password"
                    minLength={6} required value={password} onChange={event => setPassword(event.target.value)} />
            </div>
            <div className="login_box">
                <label htmlFor="signupConfirmation">Type the password again</label>
                <input type="password" id="signupConfirmation" name="confirmation" autoComplete="new-password"
                    required value={confirmation} onChange={event => setConfirmation(event.target.value)} />
            </div>
            <button type="submit" className="action_button" disabled={isBusy} aria-busy={isBusy}>Create account</button>
            <FormStatus status={status} />
        </form>
    );
}

export default SignupForm;
