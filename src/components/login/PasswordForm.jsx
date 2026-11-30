import { 
    useState 
} from "react";
import { 
    changePassword 
} from "../../services/authservice.js";
import { 
    useFeedback 
} from "../../hooks/useFeedback.js";
import { 
    findPasswordProblem, 
    MIN_PASSWORD_LENGTH 
} from "./passwordrules.js";
import FormStatus from "../common/FormStatus.jsx";

const MESSAGES = {
    changingPassword: "Updating your password...",
    passwordChanged: "Your password was updated.",
    sameAsCurrent: "Your new password must be different from your current one."
};

function PasswordForm(){
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmation, setConfirmation] = useState("");
    const { status, isBusy, showStatus, runWithFeedback } = useFeedback();

    async function handlePasswordSubmit(event){
        event.preventDefault();
        const problem = findPasswordProblem(newPassword, confirmation);
        if (problem !== null){
            showStatus("error", problem);
            return;
        }
        if (newPassword === currentPassword){
            showStatus("error", MESSAGES.sameAsCurrent);
            return;
        }
        const succeeded = await runWithFeedback({
            workingText: MESSAGES.changingPassword,
            successText: MESSAGES.passwordChanged,
            task: () => changePassword(currentPassword, newPassword)
        });
        if (succeeded) {
            setCurrentPassword("");
            setNewPassword("");
            setConfirmation("");
        }
    }

    return (
        <form onSubmit={handlePasswordSubmit}>
            <div className="login_box">
                <label htmlFor="currentPassword">Current password</label>
                <input type="password" id="currentPassword" name="currentPassword" autoComplete="current-password"
                    required value={currentPassword} onChange={event => setCurrentPassword(event.target.value)} />
            </div>
            <div className="login_box">
                <label htmlFor="newPassword">New password (at least {MIN_PASSWORD_LENGTH} characters)</label>
                <input type="password" id="newPassword" name="newPassword" autoComplete="new-password"
                    minLength={6} required value={newPassword} onChange={event => setNewPassword(event.target.value)} />
            </div>
            <div className="login_box">
                <label htmlFor="newPasswordConfirmation">Type the new password again</label>
                <input type="password" id="newPasswordConfirmation" name="confirmation" autoComplete="new-password"
                    required value={confirmation} onChange={event => setConfirmation(event.target.value)} />
            </div>
            <button type="submit" className="action_button" disabled={isBusy} aria-busy={isBusy}>Change password</button>
            <FormStatus status={status} />
        </form>
    );
}

export default PasswordForm;
