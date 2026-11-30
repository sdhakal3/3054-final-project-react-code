import { 
    useEffect, 
    useState 
} from "react";
import { 
    watchSignInState 
} from "../services/authservice.js";
import { 
    AuthContext 
} from "./authcontext.js";

// reacts to log in changes across sites
function AuthProvider({ children }){
    const [authState, setAuthState] = useState({ user: null, isChecking: true });

    useEffect(() => {
        return watchSignInState(user => setAuthState({ user, isChecking: false }));
    }, []);

    return <AuthContext.Provider value={authState}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
