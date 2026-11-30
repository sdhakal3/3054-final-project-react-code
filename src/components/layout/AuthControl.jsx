import { 
    useState 
} from "react";
import { 
    NavLink, 
    useNavigate 
} from "react-router-dom";
import { 
    logOut 
} from "../../services/authservice.js";
import { 
    useAuth 
} from "../../hooks/useAuth.js";

const LABELS = {
    login: "Login",
    logout: "Log out",
    loggingOut: "Logging out...",
    logoutFailed: "Could not log out. Try again."
};

// shows the login link or the logout button depending on who is signed in
function AuthControl(){
    const { user } = useAuth();
    const navigate = useNavigate();
    const [logoutState, setLogoutState] = useState({ isBusy: false, failed: false });

    async function handleLogoutClick() {
        setLogoutState({ isBusy: true, failed: false });
        try {
            await logOut();
            navigate("/");
        } catch {
            setLogoutState({ isBusy: false, failed: true });
        }
    }

    // nav link for login page
    if (user === null) {
        return <NavLink to="/login">{LABELS.login}</NavLink>;
    }
    let buttonLabel = LABELS.logout;
    if (logoutState.isBusy) {
        buttonLabel = LABELS.loggingOut;
    } else if (logoutState.failed) {
        buttonLabel = LABELS.logoutFailed;
    }
    return (
        <button type="button" className="nav_button" disabled={logoutState.isBusy} onClick={handleLogoutClick}>
            {buttonLabel}
        </button>
    );
}

export default AuthControl;
