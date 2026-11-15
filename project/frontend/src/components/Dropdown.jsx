import { useNavigate } from "react-router";

import "./dropdown.css";

const ExercisesDropdown = ({ choices, currentChoice, setChoice }) => {
  const navigate = useNavigate();
  return (
    <div className="dropdown">
      {currentChoice}
      <div className="dropdown-menu">
        {choices.map((choice, index) => (
          <div
            className="dropdown-choice"
            key={index}
            onClick={() => {
              setChoice(choice);
            }}
          >
            {choice}
          </div>
        ))}
        <div>
          <button
            type="button"
            onClick={() => navigate("/exercises")}
            className="dropdown-add-exercise"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExercisesDropdown;
