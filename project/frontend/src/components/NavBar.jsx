import { useContext } from "react";
import { Link } from "react-router";

import AuthContext from "../AuthContext";
import constants from "../constants";

import "../navbar.css";

const NavBar = ({ setUser }) => {
    const user = useContext(AuthContext);
    return (
        <nav className="navbar">
            <h1>Workout Tracker</h1>
            <div className="nav-links">
                {user ? (
                    <>
                        <Link to="/">History</Link>
                        <Link to="/create">Start workout</Link>
                    </>
                ) : null}
            </div>
            {user ? (
                <button
                    className="logout-button"
                    type="button"
                    onClick={async () => {
                        const url = `${constants.base_url}/api/auth/logout`;
                        const response = await fetch(url, {
                            method: "POST",
                            credentials: "include",
                        });
                        if (response.ok) setUser(null);
                    }}
                >
                    Logout
                </button>
            ) : (
                <div></div>
            )}
        </nav>
    );
};

export default NavBar;
