import constants from "../constants";

const Logout = ({ setUser }) => {
    return (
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
    );
};

export default Logout;
