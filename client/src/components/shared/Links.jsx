import React from "react";
import { Link } from "react-router";

const Links = () => {
    return [
        { name: "Home", link: "/" },
        { name: "About", link: "/about" },
        { name: "Contact", link: "/contact" },
    ].map((link) => (
        <Link
            key={link.name}
            to={link.link}
            className="text-foreground px-3 py-2 rounded-md text-xl font-medium"
        >
            {link.name}
        </Link>
    ));
};

export default Links;
