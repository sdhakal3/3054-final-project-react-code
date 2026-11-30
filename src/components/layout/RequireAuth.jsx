import { 
    Navigate 
} from "react-router-dom";
import { 
    useAuth 
} from "../../hooks/useAuth.js";

const LOGIN_REQUIRED_REASON = "login-required";

// reveals only when user is logged in
// Replaces this page in history with the login page, so Back does not loop.
function RequireAuth({ children }){
    const { user, isChecking } = useAuth();

    if (isChecking) {
        return (
            <main className="login">
                <p className="status_message" role="status">
                    <span className="spinner" aria-hidden="true"></span>Checking your account...
                </p>
            </main>
        );
    }
    if (user === null) {
        return <Navigate to="/login" replace state={{ reason: LOGIN_REQUIRED_REASON }} />;
    }
    return children;
}

export default RequireAuth;
