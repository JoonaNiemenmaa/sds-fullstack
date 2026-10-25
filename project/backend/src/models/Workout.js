import { Schema, model, Types } from "mongoose";
import User from "./User.js";

const workoutSchema = new Schema(
    {
        trainee: { type: Types.ObjectId, required: true },
        sets: [
            {
                exercise: {
                    type: String,
                    required: true,
                    validate: {
                        validator: async function (exercise) {
                            const user = await User.findById(
                                this.parent().trainee,
                            );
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
            },
        ],
    },
    { timestamps: true },
);

const Workout = model("Workout", workoutSchema);

export default Workout;
