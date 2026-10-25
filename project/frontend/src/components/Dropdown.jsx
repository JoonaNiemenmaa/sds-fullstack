import "../dropdown.css";

const Dropdown = ({ choices, currentChoice, setChoice }) => {
    return (
        <div className="dropdown">
            {currentChoice}
            <ul className="dropdown-menu">
                {choices.map((choice, index) => (
                    <li
                        className="dropdown-choice"
                        key={index}
                        onClick={() => {
                            setChoice(choice);
                        }}
                    >
                        {choice}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Dropdown;
