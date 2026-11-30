import { 
    HashRouter, 
    Route, 
    Routes 
} from "react-router-dom";
import AuthProvider from "./context/AuthProvider.jsx";
import RequireAuth from "./components/layout/RequireAuth.jsx";
import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import ChoicesPage from "./pages/ChoicesPage.jsx";
import ExtraInfoPage from "./pages/ExtraInfoPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

// HashRouter (urls look like index.html#/choices) because github pages cannot redirect deep links to index.html
// Home and Login are open to everyone, everything else sits behind RequireAuth
function App(){
    return (
        <HashRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/choices" element={<RequireAuth><ChoicesPage /></RequireAuth>} />
                    <Route path="/extra-info" element={<RequireAuth><ExtraInfoPage /></RequireAuth>} />
                    <Route path="/contact" element={<RequireAuth><ContactPage /></RequireAuth>} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </AuthProvider>
        </HashRouter>
    );
}

export default App;
