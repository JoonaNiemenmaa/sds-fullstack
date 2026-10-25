import Router from "express";
import authorize from "./authorize.js";
import Workout from "./models/Workout.js";

const workout = Router();

workout.post("/", authorize, async (request, response) => {
    const sets = request.body;

    const workout = new Workout({
        trainee: request.user.userId,
        sets: sets,
    });

    try {
        await workout.save();
        return response.status(201).send(workout);
    } catch (error) {
        console.error(error);
        const errors = Object.values(error.errors);
        const message = errors.length > 0 ? errors[0].message : error.message;
        return response.status(400).send({ message: message });
    }
});

workout.get("/", authorize, async (request, response) => {
    response.send(await Workout.find({ trainee: request.user.userId }));
});

export default workout;
