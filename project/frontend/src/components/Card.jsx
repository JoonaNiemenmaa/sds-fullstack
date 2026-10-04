const Card = ({ workout }) => {
    const date = new Date(workout.createdAt);
    return (
        <div className="workout-card">
            <h5>Workout on {date.toLocaleString()}</h5>
            <h5>Sets</h5>
            <ol>
                {workout.sets.map((set, index) => (
                    <li key={index}>{`${set.exercise} ${set.reps} reps`}</li>
                ))}
            </ol>
        </div>
    );
};

export default Card;
