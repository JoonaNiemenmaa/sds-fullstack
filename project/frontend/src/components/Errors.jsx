import "../error.css";

const Error = ({ error }) => {
    return (
        <p
            style={{
                display: error.length > 0 ? "block" : "none",
            }}
            className="error"
        >
            {error}
        </p>
    );
};

export default Error;
