import { 
    NavLink 
} from "react-router-dom";
import AuthControl from "./AuthControl.jsx";

const NAV_LINKS = [
    { to: "/", label: "Home" },
    { to: "/choices", label: "Choices" },
    { to: "/extra-info", label: "Extra Info" },
    { to: "/contact", label: "Contact Us" }
];

// NavLink adds aria-current="page" to the link of the page we are on
function SiteNav(){
    return (
        <nav className="site_nav" aria-label="Main">
            <AuthControl />
            {NAV_LINKS.map(link => (
                <NavLink key={link.to} to={link.to} end>{link.label}</NavLink>
            ))}
        </nav>
    );
}

export default SiteNav;
