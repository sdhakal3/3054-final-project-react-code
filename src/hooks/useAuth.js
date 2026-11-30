import { 
    useContext 
} from "react";
import { 
    AuthContext 
} from "../context/authcontext.js";

export function useAuth(){
    return useContext(AuthContext);
}
