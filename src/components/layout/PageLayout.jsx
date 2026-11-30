import SiteHeader from "./SiteHeader.jsx";
import SiteFooter from "./SiteFooter.jsx";
import FootnoteProvider from "../../context/FootnoteProvider.jsx";

// header + main + footer that every page shares
// headerProps go straight to the header, mainProps (class, id, aria-busy) go to main
function PageLayout({ headerProps, mainProps = {}, children }){
    return (
        <FootnoteProvider>
            <SiteHeader {...headerProps} />
            <main {...mainProps}>
                {children}
            </main>
            <SiteFooter />
        </FootnoteProvider>
    );
}

export default PageLayout;
