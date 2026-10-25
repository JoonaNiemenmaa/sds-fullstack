import { Link, useNavigate } from "react-router";
import constants from "../constants";

import "../auth.css";
import { useState } from "react";
import Error from "../components/Errors";

const Login = ({ setUser }) => {
    const navigate = useNavigate();
    const [error, setError] = useState("");

    const onLogin = async (formData) => {
        const username = formData.get("username");
        const password = formData.get("password");

        if (!username || !password) return;

        const url = `${constants.base_url}/api/auth/login`;

        const opts = {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                username: username,
                password: password,
            }),
        };

        const response = await fetch(url, opts);

        if (!response.ok) {
            const error = await response.json();
            setError(error.message);
            return;
        }

        const user = await response.json();

        setUser(user);

        navigate("/");
    };

    return (
        <form className="login-form" action={onLogin}>
            <h3 className="form-header">Login</h3>

            <div className="form-input">
                <label htmlFor="username">Username</label>
                <input name="username" type="text"></input>
            </div>

            <div className="form-input">
                <label htmlFor="password">Password</label>
                <input name="password" type="password"></input>
            </div>

            <button className="form-button">Login</button>

            <Error error={error} />

            <p>
                {"No account? "}
                <Link style={{ margin: "0px" }} to="/register">
                    Sign up
                </Link>
            </p>
        </form>
    );
};

export default Login;
