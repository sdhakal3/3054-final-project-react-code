import { 
    Link 
} from "react-router-dom";
import { 
    logOut 
} from "../../services/authservice.js";
import { 
    useFeedback 
} from "../../hooks/useFeedback.js";
import FormStatus from "../common/FormStatus.jsx";
import PasswordForm from "./PasswordForm.jsx";

const LOGGING_OUT = "Logging out...";

function SignedInView({ user }){
    const { status, isBusy, runWithFeedback } = useFeedback();

    function handleLogoutClick(){
        return runWithFeedback({
            workingText: LOGGING_OUT,
            successText: null,
            task: logOut
        });
    }

    return (
        <section className="login_form" aria-labelledby="accountHeading">
            <h2 id="accountHeading">You are logged in!</h2>
            <p className="form_intro">Signed in as <strong>{user.email}</strong></p>
            <div className="account_actions">
                <Link className="action_button" to="/choices">Start exploring instruments</Link>
                <button type="button" className="action_button secondary" disabled={isBusy}
                    aria-busy={isBusy} onClick={handleLogoutClick}>Log out</button>
            </div>
            <FormStatus status={status} />
            <hr />
            <h3>Change your password</h3>
            <PasswordForm />
        </section>
    );
}

export default SignedInView;
