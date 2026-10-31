import "./card.css";

const WorkoutCard = ({ workout, setWorkout, selected }) => {
  const date = new Date(workout.createdAt);
  const exercises = [];

  for (const set of workout.sets) {
    if (!exercises.includes(set.exercise)) exercises.push(set.exercise);
  }

  let exercisesString = "";

  for (let i = 0; i < exercises.length; i++) {
    if (i === exercises.length - 1) {
      exercisesString += `${exercises[i]}`;
    } else if (i === exercises.length - 2) {
      exercisesString += `${exercises[i]} & `;
    } else {
      exercisesString += `${exercises[i]}, `;
    }
  }

  let classes = "workout-card";

  if (selected) classes += " selected";

  return (
    <div onClick={() => setWorkout(workout)} className={classes}>
      <h4>Workout on {date.toLocaleDateString()}</h4>
      <p>{exercisesString}</p>
    </div>
  );
};

export default WorkoutCard;
