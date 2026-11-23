import { Router } from "express";
import authorize from "./authorize.js";
import Workout from "./models/Workout.js";
import User from "./models/User.js";

const stats = Router();

const WORKOUT_LIMIT = 30;

stats.get("/:exercise", authorize, async (request, response) => {
  const exercise = request.params.exercise;

  const user = await User.findById(request.user.userId);

  if (!user.exercises.includes(exercise)) {
    return response.status(404).send({ message: "exercise not found" });
  }

  const workouts = await Workout.find({
    sets: {
      $elemMatch: { exercise: exercise },
    },
  })
    .sort({ _id: -1 })
    .limit(WORKOUT_LIMIT);

  console.log(workouts);

  let mostReps = 0;
  let totalReps = 0;

  for (const workout of workouts) {
    for (const set of workout.sets) {
      if (set.exercise === exercise) {
        totalReps += set.reps;
        if (set.reps > mostReps) {
          mostReps = set.reps;
        }
      }
    }
  }

  const totalRepsChartData = workouts.map((workout) => ({
    date: workout.createdAt,
    totalReps: workout.sets.reduce(
      (totalReps, set) =>
        set.exercise === exercise ? totalReps + set.reps : totalReps,
      0,
    ),
  }));

  const mostRepsChartData = workouts.map((workout) => ({
    date: workout.createdAt,
    mostReps: workout.sets.reduce(
      (mostReps, set) => (set.exercise === exercise ? set.reps : mostReps),
      0,
    ),
  }));

  return response.json({
    mostReps: mostReps,
    totalReps: totalReps,
    totalRepsChartData: totalRepsChartData.reverse(),
    mostRepsChartData: mostRepsChartData.reverse(),
  });
});

export default stats;
