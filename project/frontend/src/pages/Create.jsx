import { useContext, useState } from "react";
import config from "../constants";
import { useNavigate } from "react-router";
import AuthContext from "../AuthContext";
import Dropdown from "../components/Dropdown";

import "../create.css";
import Error from "../components/Errors";

const Create = () => {
    const user = useContext(AuthContext);
    const [sets, setSets] = useState(
        JSON.parse(localStorage.getItem("sets")) || [],
    );
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const addSet = (formData) => {
        const exercise = choice;
        const reps = parseInt(formData.get("reps"));
        const rest = parseInt(formData.get("rest"));

        if (!exercise && !reps && !rest) return;

        const newSets = sets.map((set) => set);

        newSets.push({
            exercise: exercise,
            reps: reps,
            rest: rest,
        });

        localStorage.setItem("sets", JSON.stringify(newSets));
        setSets(newSets);
    };

    const finishWorkout = async () => {
        if (sets.length === 0) return;

        const response = await fetch(`${config.base_url}/api/workout`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(sets),
        });

        if (!response.ok) {
            const json = await response.json();
            console.log(json);
            setError(json.message);
            return;
        }

        localStorage.setItem("sets", null);

        navigate("/");
    };

    const [choice, setChoice] = useState(
        user ? user.exercises[0] : "Placeholder",
    );

    return (
        <>
            <form className="create-form" action={addSet}>
                <Dropdown
                    choices={user ? user.exercises : []}
                    currentChoice={choice}
                    setChoice={setChoice}
                />

                <input placeholder="reps" name="reps" type="number" />

                <input placeholder="rest (s)" name="rest" type="number" />

                <button>Add set</button>
            </form>
            <table className="sets-table">
                <thead>
                    <tr>
                        <th className="sets-table-head" scope="col">
                            Set
                        </th>
                        <th className="sets-table-head" scope="col">
                            Exercise
                        </th>
                        <th className="sets-table-head" scope="col">
                            Reps
                        </th>
                        <th className="sets-table-head" scope="col">
                            Rest
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {sets.map((set, index) => (
                        <tr className="sets-table-row" key={index}>
                            <td className="sets-table-data">{index + 1}</td>
                            <td className="sets-table-data">{set.exercise}</td>
                            <td className="sets-table-data">{set.reps}</td>
                            <td className="sets-table-data">{`${set.rest}s`}</td>
                            <td className="sets-table-data">
                                <button
                                    className="delete-set-button"
                                    onClick={() => {
                                        setSets(sets.filter((s) => s !== set));
                                    }}
                                >
                                    -
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <button
                className="finish-button"
                type="button"
                onClick={finishWorkout}
            >
                Finish Workout
            </button>
            <Error error={error} />
        </>
    );
};

export default Create;
