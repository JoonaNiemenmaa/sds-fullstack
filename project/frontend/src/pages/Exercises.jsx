import { useState, useEffect } from "react";

import Error from "../components/Errors";
import constants from "../constants";

import "./exercises.css";

const Exercises = () => {
  const [error, setError] = useState("");
  const [selected, setSelected] = useState([]);
  const [exercises, setExercises] = useState([]);

  useEffect(() => {
    const fetchExercises = async () => {
      const response = await fetch(`${constants.base_url}/api/exercise/`, {
        credentials: "include",
      });

      if (!response.ok) return;

      const json = await response.json();

      setExercises(json);
    };

    fetchExercises();
  }, []);

  const putExercises = async (formData) => {
    const exercise = formData.get("exercise");

    const response = await fetch(`${constants.base_url}/api/exercise`, {
      method: "PUT",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        exercise: exercise,
      }),
    });

    const json = await response.json();

    if (!response.ok) {
      setError(json.message);
      return;
    }

    setExercises(json);
  };

  const deleteExercises = async () => {
    const response = await fetch(`${constants.base_url}/api/exercise`, {
      method: "DELETE",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        exercises: selected,
      }),
    });

    const json = await response.json();

    if (!response.ok) {
      setError(json.message);
      return;
    }

    setSelected([]);

    setExercises(json);
  };

  return (
    <div>
      <form className="exercises-form" action={putExercises}>
        <input placeholder="exercise" name="exercise" type="text" />
        <button type="submit">Add exercise</button>
        <button
          className="exercises-delete-button"
          type="button"
          onClick={deleteExercises}
        >
          Delete selected
        </button>
      </form>
      <Error error={error} />
      <ul className="exercises-list">
        {exercises.map((exercise, index) => (
          <li
            className={`exercises-list-item ${selected.includes(exercise) ? "selected" : ""}`}
            key={index}

            onClick={() => {
              if (selected.includes(exercise)) {
                setSelected(selected.filter((item) => item !== exercise));
              } else {
                setSelected(selected.concat(exercise));
              }
            }}
          >
            {exercise}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Exercises;
