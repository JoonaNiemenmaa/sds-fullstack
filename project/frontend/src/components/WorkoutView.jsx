import "./workoutview.css";

const WorkoutView = ({ workout }) => {
  if (!workout) return <h3 className="workout-view-no-workout">No workout</h3>;
  const date = new Date(workout.createdAt);
  return (
    <div className="sets-view">
      <h2 className="workout-title">Workout on {date.toLocaleString()}</h2>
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
          {workout
            ? workout.sets.map((set, index) => (
                <tr className="sets-table-row" key={index}>
                  <td className="sets-table-data">{index + 1}</td>
                  <td className="sets-table-data">{set.exercise}</td>
                  <td className="sets-table-data">{set.reps}</td>
                  <td className="sets-table-data">{`${set.rest}s`}</td>
                </tr>
              ))
            : null}
        </tbody>
      </table>
      <button className="delete-button">Delete</button>
    </div>
  );
};

export default WorkoutView;
