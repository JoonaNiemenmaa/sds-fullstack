import { useNavigate, Link } from "react-router";
import constants from "../constants";

import "../auth.css";

const Register = () => {
    const navigate = useNavigate();

    const onRegister = async (formData) => {
        const username = formData.get("username");
        const password = formData.get("password");
        const confirmPassword = formData.get("confirmPassword");

        if (!username || !password) return;

        if (password !== confirmPassword) return;

        const url = `${constants.base_url}/api/auth/register`;

        const opts = {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                username: username,
                password: password,
            }),
        };

        const response = await fetch(url, opts);

        if (!response.ok) return;

        navigate("/login");
    };

    return (
        <form className="register-form" action={onRegister}>
            <h3 className="form-header">Register</h3>

            <div className="form-input">
                <label htmlFor="username">Username</label>
                <input name="username" type="text"></input>
            </div>

            <div className="form-input">
                <label htmlFor="password">Password</label>
                <input name="password" type="password"></input>
            </div>

            <div className="form-input">
                <label htmlFor="confirmPassword">Confirm password</label>
                <input name="confirmPassword" type="password"></input>
            </div>

            <button className="form-button">Register</button>

            <p>
                {"Already have an account? "}
                <Link style={{ margin: "0px" }} to="/login">
                    Log in
                </Link>
            </p>
        </form>
    );
};

export default Register;
