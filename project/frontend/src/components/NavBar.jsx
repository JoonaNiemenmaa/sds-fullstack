import { useContext } from "react";

import AuthContext from "../AuthContext";
import Logout from "./Logout";
import NavLinks from "./NavLinks";

import "../navbar.css";

const NavBar = ({ setUser }) => {
    const user = useContext(AuthContext);
    return (
        <nav className="navbar">
            <div className="nav-content">
                <h1 className="nav-header">Workout Tracker</h1>
                {user ? <NavLinks /> : null}
                {user ? <Logout setUser={setUser} /> : null}
            </div>
        </nav>
    );
};

export default NavBar;
