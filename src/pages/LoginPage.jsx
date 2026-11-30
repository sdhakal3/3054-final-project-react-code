import { 
    useLocation 
} from "react-router-dom";
import { 
    useAuth 
} from "../hooks/useAuth.js";
import PageLayout from "../components/layout/PageLayout.jsx";
import SignedOutView from "../components/login/SignedOutView.jsx";
import SignedInView from "../components/login/SignedInView.jsx";

const LOGIN_REQUIRED_REASON = "login-required";
const LOGIN_REQUIRED_MESSAGE = "Please log in or sign up to see that page.";

function LoginPage(){
    const { user, isChecking } = useAuth();
    const location = useLocation();
    const showNotice = user === null && location.state?.reason === LOGIN_REQUIRED_REASON;

    let content = null;
    if (isChecking) {
        content = (
            <p className="status_message" role="status">
                <span className="spinner" aria-hidden="true"></span>Checking your account...
            </p>
        );
    } else if (user === null) {
        content = <SignedOutView />;
    } else {
        content = <SignedInView user={user} />;
    }

    return (
        <PageLayout
            headerProps={{ title: "The Orchestra", prompt: "Log in or create an account to explore." }}
            mainProps={{ className: "login" }}>
            <title>Login</title>
            <div className="auth_panel">
                {showNotice && <p className="page_notice" role="status">{LOGIN_REQUIRED_MESSAGE}</p>}
                {content}
            </div>
        </PageLayout>
    );
}

export default LoginPage;
