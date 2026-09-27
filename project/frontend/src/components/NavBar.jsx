import { useContext } from "react";
import { Link } from "react-router";

import AuthContext from "../AuthContext";
import constants from "../constants";

const NavBar = ({ setUser }) => {
    const token = useContext(AuthContext);
    return (
        <nav class="navbar">
            <Link class="link" to={"/"}>
                Index
            </Link>
            <Link class="link" to={"/login"}>
                Login
            </Link>
            <Link class="link" to={"/register"}>
                Register
            </Link>
            {token ? (
                <button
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
            ) : null}
        </nav>
    );
};

export default NavBar;
