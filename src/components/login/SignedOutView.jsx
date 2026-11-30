import { 
    useState 
} from "react";
import { 
    MODES 
} from "./modes.js";
import AuthToggle from "./AuthToggle.jsx";
import LoginForm from "./LoginForm.jsx";
import SignupForm from "./SignupForm.jsx";

const MODE_TEXT = {
    login: { heading: "Log in", intro: "Log in to explore the instruments and send us feedback." },
    signup: { heading: "Create an account", intro: "Sign up with your email address and a password." }
};

// switching modes swaps the form, which also clears whatever status the other form was showing
function SignedOutView(){
    const [mode, setMode] = useState(MODES.login);
    return (
        <section className="login_form" aria-labelledby="authHeading">
            <h2 id="authHeading">{MODE_TEXT[mode].heading}</h2>
            <p className="form_intro" id="authIntro">{MODE_TEXT[mode].intro}</p>
            <AuthToggle mode={mode} onChangeMode={setMode} />
            {mode === MODES.login ? <LoginForm /> : <SignupForm />}
        </section>
    );
}

export default SignedOutView;
