import { Schema, model, Types } from "mongoose";
import User from "./User.js";

const setsSchema = new Schema({
  exercise: {
    type: String,
    required: true,
    validate: {
      validator: async function (exercise) {
        const user = await User.findById(this.parent().trainee);
        return user.exercises.includes(exercise);
      },
      message: "Exercise does not exist",
    },
  },
  reps: {
    type: Number,
    min: [1, "Reps must be greater than one"],
    validate: {
      validator: Number.isInteger,
      message: "Must be a whole number",
    },
    required: true,
  },
  rest: {
    type: Number,
    min: [1, "Rest time must be longer than one second"],
    validate: {
      validator: Number.isInteger,
      message: "Must be a whole number",
    },
    required: true,
  },
});

const workoutSchema = new Schema(
  {
    trainee: { type: Types.ObjectId, required: true },
    sets: {
      type: [setsSchema],
      required: true,
      validate: {
        validator: function (v) {
          console.log(v);
          return v.length > 0;
        },
        message: "There must be more than one set",
      },
    },
  },
  { timestamps: true },
);

const Workout = model("Workout", workoutSchema);

export default Workout;
