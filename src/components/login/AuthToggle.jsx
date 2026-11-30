import { 
    MODES 
} from "./modes.js";

function AuthToggle({ mode, onChangeMode }){
    return (
        <div className="auth_toggle" role="group" aria-label="Choose what you want to do">
            <button type="button" aria-pressed={mode === MODES.login} onClick={() => onChangeMode(MODES.login)}>Log in</button>
            <button type="button" aria-pressed={mode === MODES.signup} onClick={() => onChangeMode(MODES.signup)}>Sign up</button>
        </div>
    );
}

export default AuthToggle;
