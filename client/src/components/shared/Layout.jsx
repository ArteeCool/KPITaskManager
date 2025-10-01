import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";

import { Outlet } from "react-router";

const Layout = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <Outlet />
            <Footer />
        </div>
    );
};

export default Layout;
