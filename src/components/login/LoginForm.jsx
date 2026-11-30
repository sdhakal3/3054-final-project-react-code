import { 
    useState 
} from "react";
import { 
    logIn 
} from "../../services/authservice.js";
import { 
    useFeedback 
} from "../../hooks/useFeedback.js";
import FormStatus from "../common/FormStatus.jsx";

const LOGGING_IN = "Logging in...";

function LoginForm(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { status, isBusy, runWithFeedback } = useFeedback();

    async function handleLoginSubmit(event){
        event.preventDefault();
        const succeeded = await runWithFeedback({
            workingText: LOGGING_IN,
            successText: null,
            task: () => logIn(email.trim(), password)
        });
        if (succeeded) {
            setEmail("");
            setPassword("");
        }
    }

    return (
        <form onSubmit={handleLoginSubmit}>
            <div className="login_box">
                <label htmlFor="loginEmail">Email</label>
                <input type="email" id="loginEmail" name="email" placeholder="johndoe@example.com"
                    autoComplete="email" required value={email} onChange={event => setEmail(event.target.value)} />
            </div>
            <div className="login_box">
                <label htmlFor="loginPassword">Password</label>
                <input type="password" id="loginPassword" name="password" placeholder="Enter your password"
                    autoComplete="current-password" required value={password} onChange={event => setPassword(event.target.value)} />
            </div>
            <button type="submit" className="action_button" disabled={isBusy} aria-busy={isBusy}>Log in</button>
            <FormStatus status={status} />
        </form>
    );
}

export default LoginForm;
