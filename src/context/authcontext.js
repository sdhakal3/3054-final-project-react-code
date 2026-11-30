import { 
    createContext 
} from "react";

// holds { user, isChecking } for the whole app
export const AuthContext = createContext({ user: null, isChecking: true });
